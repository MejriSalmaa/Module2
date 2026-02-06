import React from 'react';
import { Invoice } from '@/types';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface InvoiceTableProps {
  invoices: Invoice[];
  title?: string;
  className?: string;
}

const statusStyles = {
  pending: 'bg-warning/10 text-warning border-warning/20',
  paid: 'bg-success/10 text-success border-success/20',
  overdue: 'bg-destructive/10 text-destructive border-destructive/20',
};

export const InvoiceTable: React.FC<InvoiceTableProps> = ({ invoices, title, className }) => {
  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  return (
    <div
      className={cn(
        'rounded-xl border border-dashboard-stat-border bg-dashboard-stat-bg shadow-card animate-fade-in overflow-hidden',
        className
      )}
    >
      {title && (
        <div className="border-b border-border px-5 py-4">
          <h3 className="font-semibold">{title}</h3>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Invoice
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Amount
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Due Date
              </th>
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {invoices.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-5 py-8 text-center text-muted-foreground">
                  No invoices to display
                </td>
              </tr>
            ) : (
              invoices.map((invoice) => (
                <tr key={invoice.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-4">
                    <span className="font-medium">{invoice.invoiceNumber}</span>
                  </td>
                  <td className="px-5 py-4">
                    {formatCurrency(invoice.amount, invoice.currency)}
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">{invoice.dueDate}</td>
                  <td className="px-5 py-4">
                    <Badge
                      variant="outline"
                      className={cn('capitalize', statusStyles[invoice.status])}
                    >
                      {invoice.status}
                    </Badge>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
