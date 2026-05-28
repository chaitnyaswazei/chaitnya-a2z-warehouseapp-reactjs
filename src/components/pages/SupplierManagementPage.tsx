import { useState, useCallback, useEffect } from "react";
import {
  Truck,
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Building2,
  Globe,
  Mail,
  Phone,
  MapPin,
  FileText,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { UnifiedFormDialog } from "../ui/unified-form-dialog";
import type { FormSection, FormFieldValue } from "../ui/unified-form-dialog";
import { toast } from "sonner";
import type { UserRole } from "../../App";
import { useSuppliers, useSupplierMutations } from "../../hooks/useSuppliers";
import type {
  Supplier,
  CreateSupplierRequest,
  UpdateSupplierRequest,
} from "../../api/types/suppliers.types";

interface SupplierManagementPageProps {
  currentRole: UserRole;
}

// Convert nested Supplier address to flat form data for editing
const supplierToFormData = (supplier: Supplier): Record<string, FormFieldValue> => ({
  code: supplier.code,
  company_name: supplier.company_name,
  contact_name: supplier.contact_name || "",
  email: supplier.email || "",
  phone: supplier.phone || "",
  website: supplier.website || "",
  address_street: supplier.address?.street || "",
  address_city: supplier.address?.city || "",
  address_state: supplier.address?.state || "",
  address_postal_code: supplier.address?.postal_code || "",
  address_country: supplier.address?.country || "",
  payment_terms: supplier.payment_terms || "",
  lead_time_days: supplier.lead_time_days ?? "",
  notes: supplier.notes || "",
  is_active: supplier.is_active,
});

// Clean form data: remove empty strings so API doesn't store them as empty
const cleanFormData = (data: Record<string, FormFieldValue>): Record<string, FormFieldValue> => {
  const cleaned: Record<string, FormFieldValue> = {};
  for (const [key, value] of Object.entries(data)) {
    if (value === "" || value === undefined) continue;
    if (key === "lead_time_days" && value !== "" && value !== null && value !== undefined) {
      cleaned[key] = Number(value);
    } else {
      cleaned[key] = value;
    }
  }
  return cleaned;
};

const getCreateFormSections = (): FormSection[] => [
  {
    id: "basic-info",
    title: "Basic Information",
    fields: [
      {
        id: "code",
        label: "Supplier Code",
        type: "text",
        placeholder: "e.g. SUP-ACME",
        required: true,
        width: "half",
      },
      {
        id: "company_name",
        label: "Company Name",
        type: "text",
        placeholder: "e.g. Acme Supplies Inc.",
        required: true,
        width: "half",
      },
      {
        id: "contact_name",
        label: "Contact Name",
        type: "text",
        placeholder: "e.g. Jane Smith",
        width: "half",
      },
      {
        id: "email",
        label: "Email",
        type: "email",
        placeholder: "e.g. jane@acmesupplies.com",
        width: "half",
      },
      {
        id: "phone",
        label: "Phone",
        type: "text",
        placeholder: "e.g. +1-555-0200",
        width: "half",
      },
      {
        id: "website",
        label: "Website",
        type: "text",
        placeholder: "e.g. https://acmesupplies.com",
        width: "half",
      },
    ],
  },
  {
    id: "address",
    title: "Address",
    collapsible: true,
    defaultExpanded: true,
    fields: [
      {
        id: "address_street",
        label: "Street",
        type: "text",
        placeholder: "e.g. 500 Industrial Pkwy",
      },
      {
        id: "address_city",
        label: "City",
        type: "text",
        placeholder: "e.g. Dallas",
        width: "half",
      },
      {
        id: "address_state",
        label: "State",
        type: "text",
        placeholder: "e.g. TX",
        width: "half",
      },
      {
        id: "address_postal_code",
        label: "Postal Code",
        type: "text",
        placeholder: "e.g. 75201",
        width: "half",
      },
      {
        id: "address_country",
        label: "Country",
        type: "text",
        placeholder: "e.g. USA",
        width: "half",
      },
    ],
  },
  {
    id: "business-details",
    title: "Business Details",
    collapsible: true,
    defaultExpanded: true,
    fields: [
      {
        id: "payment_terms",
        label: "Payment Terms",
        type: "text",
        placeholder: "e.g. Net 30",
        width: "half",
      },
      {
        id: "lead_time_days",
        label: "Lead Time (days)",
        type: "number",
        placeholder: "e.g. 7",
        min: 0,
        width: "half",
      },
      {
        id: "is_active",
        label: "Active",
        type: "switch",
        defaultValue: true,
        description: "Inactive suppliers won't appear in selection lists",
      },
      {
        id: "notes",
        label: "Notes",
        type: "textarea",
        placeholder: "Additional notes about this supplier...",
      },
    ],
  },
];

const getEditFormSections = (): FormSection[] => {
  const sections = getCreateFormSections();
  // Make code read-only in edit mode
  const basicInfo = sections.find(s => s.id === "basic-info");
  if (basicInfo) {
    const codeField = basicInfo.fields.find(f => f.id === "code");
    if (codeField) {
      codeField.disabled = true;
    }
  }
  return sections;
};

// Format address for display
const formatAddress = (supplier: Supplier): string => {
  const parts = [
    supplier.address?.street,
    supplier.address?.city,
    supplier.address?.state,
    supplier.address?.postal_code,
    supplier.address?.country,
  ].filter(Boolean);
  return parts.join(", ") || "—";
};

export function SupplierManagementPage({ currentRole }: SupplierManagementPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Dialogs
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);

  // Search debounce
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // API hooks
  const { suppliers, pagination, isLoading, error, refetch, setParams } = useSuppliers({
    page: currentPage,
    page_size: itemsPerPage,
  });
  const { createSupplier, updateSupplier, deleteSupplier, isLoading: isMutating } = useSupplierMutations();

  // Update params when filters change
  useEffect(() => {
    setParams({
      page: currentPage,
      page_size: itemsPerPage,
      search: debouncedSearch || undefined,
      is_active: statusFilter === "all" ? undefined : statusFilter === "active",
      sort_by: "company_name",
      sort_order: "asc",
    });
  }, [currentPage, debouncedSearch, statusFilter, setParams, itemsPerPage]);

  // CRUD handlers
  const handleCreate = useCallback(async (formData: Record<string, FormFieldValue>) => {
    const cleaned = cleanFormData(formData) as unknown as CreateSupplierRequest;
    const result = await createSupplier(cleaned);
    if (result) {
      toast.success(`Supplier "${result.company_name}" created successfully`);
      setIsCreateDialogOpen(false);
      refetch();
    } else {
      toast.error("Failed to create supplier");
    }
  }, [createSupplier, refetch]);

  const handleEdit = useCallback(async (formData: Record<string, FormFieldValue>) => {
    if (!selectedSupplier) return;
    const cleaned = cleanFormData(formData) as unknown as UpdateSupplierRequest;
    const result = await updateSupplier(selectedSupplier.id, cleaned);
    if (result) {
      toast.success(`Supplier "${result.company_name}" updated successfully`);
      setIsEditDialogOpen(false);
      setSelectedSupplier(null);
      refetch();
    } else {
      toast.error("Failed to update supplier");
    }
  }, [selectedSupplier, updateSupplier, refetch]);

  const handleDelete = useCallback(async () => {
    if (!selectedSupplier) return;
    const success = await deleteSupplier(selectedSupplier.id);
    if (success) {
      toast.success(`Supplier "${selectedSupplier.company_name}" deleted successfully`);
      setIsDeleteDialogOpen(false);
      setSelectedSupplier(null);
      refetch();
    } else {
      toast.error("Failed to delete supplier");
    }
  }, [selectedSupplier, deleteSupplier, refetch]);

  const openEdit = (supplier: Supplier) => {
    setSelectedSupplier(supplier);
    setIsEditDialogOpen(true);
  };

  const openDelete = (supplier: Supplier) => {
    setSelectedSupplier(supplier);
    setIsDeleteDialogOpen(true);
  };

  const openView = (supplier: Supplier) => {
    setSelectedSupplier(supplier);
    setIsViewDialogOpen(true);
  };

  const totalPages = pagination.total_pages || 1;

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-full overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Truck className="w-6 h-6" />
            Supplier Management
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your suppliers and vendor relationships
          </p>
        </div>
        <Button onClick={() => setIsCreateDialogOpen(true)} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Supplier
        </Button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search suppliers by name, code, email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={(value) => { setStatusFilter(value); setCurrentPage(1); }}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0" />
          <p className="text-sm text-destructive">{error}</p>
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            Retry
          </Button>
        </div>
      )}

      {/* Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted hover:bg-muted">
              <TableHead className="w-[12%]">Code</TableHead>
              <TableHead className="w-[22%]">Company</TableHead>
              <TableHead className="w-[15%]">Contact</TableHead>
              <TableHead className="w-[18%]">Email</TableHead>
              <TableHead className="w-[12%]">Phone</TableHead>
              <TableHead className="w-[10%]">Status</TableHead>
              <TableHead className="w-[11%] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-12">
                  <div className="flex items-center justify-center gap-2 text-muted-foreground">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Loading suppliers...
                  </div>
                </TableCell>
              </TableRow>
            ) : suppliers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-12">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Truck className="w-10 h-10 opacity-30" />
                    <p className="font-medium">No suppliers found</p>
                    <p className="text-sm">
                      {searchQuery || statusFilter !== "all"
                        ? "Try adjusting your search or filters"
                        : "Click \"Add Supplier\" to create your first supplier"}
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              suppliers.map((supplier) => (
                <TableRow key={supplier.id} className="hover:bg-muted/50">
                  <TableCell className="font-mono text-sm font-medium">
                    {supplier.code}
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{supplier.company_name}</div>
                    {supplier.address?.city && (
                      <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3" />
                        {[supplier.address.city, supplier.address.state, supplier.address.country].filter(Boolean).join(", ")}
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="text-sm">
                    {supplier.contact_name || <span className="text-muted-foreground">—</span>}
                  </TableCell>
                  <TableCell className="text-sm">
                    {supplier.email ? (
                      <span className="text-blue-600 dark:text-blue-400">{supplier.email}</span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="text-sm">
                    {supplier.phone || <span className="text-muted-foreground">—</span>}
                  </TableCell>
                  <TableCell>
                    <Badge variant={supplier.is_active ? "default" : "secondary"}>
                      {supplier.is_active ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openView(supplier)}>
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => openEdit(supplier)}>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => openDelete(supplier)}
                          className="text-destructive focus:text-destructive"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {/* Pagination */}
        {!isLoading && suppliers.length > 0 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Showing {((currentPage - 1) * itemsPerPage) + 1}–{Math.min(currentPage * itemsPerPage, pagination.total_items)} of {pagination.total_items} suppliers
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage <= 1}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <span className="text-sm font-medium px-2">
                {currentPage} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage >= totalPages}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Create Dialog */}
      <UnifiedFormDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        title="Add Supplier"
        description="Create a new supplier record"
        sections={getCreateFormSections()}
        onSubmit={handleCreate}
        onCancel={() => setIsCreateDialogOpen(false)}
        submitLabel="Create Supplier"
        size="lg"
      />

      {/* Edit Dialog */}
      {selectedSupplier && (
        <UnifiedFormDialog
          open={isEditDialogOpen}
          onOpenChange={(open) => {
            setIsEditDialogOpen(open);
            if (!open) setSelectedSupplier(null);
          }}
          title="Edit Supplier"
          description={`Editing ${selectedSupplier.company_name}`}
          sections={getEditFormSections()}
          initialData={supplierToFormData(selectedSupplier)}
          onSubmit={handleEdit}
          onCancel={() => {
            setIsEditDialogOpen(false);
            setSelectedSupplier(null);
          }}
          submitLabel="Save Changes"
          size="lg"
        />
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={(open) => {
        setIsDeleteDialogOpen(open);
        if (!open) setSelectedSupplier(null);
      }}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="w-5 h-5" />
              Delete Supplier
            </DialogTitle>
            <DialogDescription>
              This will deactivate the supplier. The record will be preserved but marked as inactive.
            </DialogDescription>
          </DialogHeader>
          {selectedSupplier && (
            <div className="bg-muted/50 rounded-lg p-4 space-y-2">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">{selectedSupplier.company_name}</span>
              </div>
              <div className="text-sm text-muted-foreground">
                Code: <span className="font-mono">{selectedSupplier.code}</span>
              </div>
              {selectedSupplier.contact_name && (
                <div className="text-sm text-muted-foreground">
                  Contact: {selectedSupplier.contact_name}
                </div>
              )}
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setIsDeleteDialogOpen(false);
                setSelectedSupplier(null);
              }}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isMutating}
            >
              {isMutating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Supplier
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Detail Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={(open) => {
        setIsViewDialogOpen(open);
        if (!open) setSelectedSupplier(null);
      }}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5" />
              Supplier Details
            </DialogTitle>
          </DialogHeader>
          {selectedSupplier && (
            <div className="space-y-6">
              {/* Basic Info */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg">{selectedSupplier.company_name}</h3>
                  <Badge variant={selectedSupplier.is_active ? "default" : "secondary"}>
                    {selectedSupplier.is_active ? "Active" : "Inactive"}
                  </Badge>
                </div>
                <div className="text-sm font-mono text-muted-foreground">
                  {selectedSupplier.code}
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Contact</h4>
                <div className="grid grid-cols-1 gap-2 text-sm">
                  {selectedSupplier.contact_name && (
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      {selectedSupplier.contact_name}
                    </div>
                  )}
                  {selectedSupplier.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <span className="text-blue-600 dark:text-blue-400">{selectedSupplier.email}</span>
                    </div>
                  )}
                  {selectedSupplier.phone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      {selectedSupplier.phone}
                    </div>
                  )}
                  {selectedSupplier.website && (
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <span className="text-blue-600 dark:text-blue-400">{selectedSupplier.website}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Address */}
              {(selectedSupplier.address?.street || selectedSupplier.address?.city) && (
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Address</h4>
                  <div className="flex items-start gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                    <span>{formatAddress(selectedSupplier)}</span>
                  </div>
                </div>
              )}

              {/* Business Details */}
              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Business Details</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-muted-foreground">Payment Terms</span>
                    <p className="font-medium">{selectedSupplier.payment_terms || "—"}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Lead Time</span>
                    <p className="font-medium">
                      {selectedSupplier.lead_time_days != null
                        ? `${selectedSupplier.lead_time_days} days`
                        : "—"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Notes */}
              {selectedSupplier.notes && (
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Notes</h4>
                  <div className="flex items-start gap-2 text-sm">
                    <FileText className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                    <p className="whitespace-pre-wrap">{selectedSupplier.notes}</p>
                  </div>
                </div>
              )}

              {/* Timestamps */}
              <div className="text-xs text-muted-foreground border-t border-border pt-3 flex justify-between">
                <span>Created: {new Date(selectedSupplier.created_at).toLocaleDateString()}</span>
                <span>Updated: {new Date(selectedSupplier.updated_at).toLocaleDateString()}</span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
