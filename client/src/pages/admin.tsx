import { useQuery } from "@tanstack/react-query";
import { AuditLog } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShoppingBag, DollarSign, Users, TrendingUp, ArrowUp, ArrowDown, Download, Filter, Search } from "lucide-react";
import { useState } from "react";

export default function Admin() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: auditLogs, isLoading: logsLoading } = useQuery<AuditLog[]>({
    queryKey: ["/api/audit-logs"],
  });

  const { data: metrics, isLoading: metricsLoading } = useQuery<any>({
    queryKey: ["/api/admin/metrics"],
  });

  const filteredLogs = auditLogs?.filter((log) =>
    searchQuery
      ? log.userEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.resource.toLowerCase().includes(searchQuery.toLowerCase())
      : true
  );

  const getActionColor = (action: string) => {
    switch (action) {
      case "CREATE":
        return "bg-green-100 text-green-800";
      case "UPDATE":
        return "bg-blue-100 text-blue-800";
      case "DELETE":
        return "bg-red-100 text-red-800";
      case "READ":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: string) => {
    return status === "Success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800";
  };

  return (
    <section className="py-16 bg-background min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Monitor team performance metrics and audit logs for compliance</p>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metricsLoading ? (
            [...Array(4)].map((_, i) => <Skeleton key={i} className="h-32 rounded-lg" />)
          ) : (
            <>
              <div className="metric-card bg-card rounded-lg p-6 card-shadow" data-testid="metric-orders">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <ShoppingBag className="text-primary" size={24} />
                  </div>
                  <span className="text-xs text-green-600 font-semibold flex items-center gap-1">
                    <ArrowUp size={14} />
                    12.5%
                  </span>
                </div>
                <div className="text-2xl font-bold mb-1">{metrics?.totalOrders || 0}</div>
                <div className="text-sm text-muted-foreground">Total Orders</div>
              </div>

              <div className="metric-card bg-card rounded-lg p-6 card-shadow" data-testid="metric-revenue">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="text-green-600" size={24} />
                  </div>
                  <span className="text-xs text-green-600 font-semibold flex items-center gap-1">
                    <ArrowUp size={14} />
                    8.2%
                  </span>
                </div>
                <div className="text-2xl font-bold mb-1">${metrics?.totalRevenue?.toFixed(2) || "0.00"}</div>
                <div className="text-sm text-muted-foreground">Revenue (MTD)</div>
              </div>

              <div className="metric-card bg-card rounded-lg p-6 card-shadow" data-testid="metric-customers">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="text-blue-600" size={24} />
                  </div>
                  <span className="text-xs text-green-600 font-semibold flex items-center gap-1">
                    <ArrowUp size={14} />
                    24.3%
                  </span>
                </div>
                <div className="text-2xl font-bold mb-1">{metrics?.activeCustomers || 0}</div>
                <div className="text-sm text-muted-foreground">Active Customers</div>
              </div>

              <div className="metric-card bg-card rounded-lg p-6 card-shadow" data-testid="metric-conversion">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="text-yellow-600" size={24} />
                  </div>
                  <span className="text-xs text-destructive font-semibold flex items-center gap-1">
                    <ArrowDown size={14} />
                    2.4%
                  </span>
                </div>
                <div className="text-2xl font-bold mb-1">{metrics?.conversionRate || "0"}%</div>
                <div className="text-sm text-muted-foreground">Conversion Rate</div>
              </div>
            </>
          )}
        </div>

        {/* Audit Logs */}
        <div className="bg-card rounded-lg p-6 card-shadow">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold">Audit Logs</h2>
              <p className="text-sm text-muted-foreground">System activity tracking for compliance</p>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Input
                  type="search"
                  placeholder="Search logs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 w-64"
                  data-testid="input-search-logs"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
              </div>
              <Button variant="outline" size="icon" data-testid="button-filter-logs">
                <Filter size={18} />
              </Button>
              <Button variant="outline" size="icon" data-testid="button-export-logs">
                <Download size={18} />
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-semibold">Timestamp</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold">User</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold">Action</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold">Resource</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold">IP Address</th>
                </tr>
              </thead>
              <tbody>
                {logsLoading ? (
                  [...Array(5)].map((_, i) => (
                    <tr key={i} className="border-b border-border">
                      <td className="py-3 px-4"><Skeleton className="h-4 w-32" /></td>
                      <td className="py-3 px-4"><Skeleton className="h-8 w-48" /></td>
                      <td className="py-3 px-4"><Skeleton className="h-6 w-20" /></td>
                      <td className="py-3 px-4"><Skeleton className="h-4 w-24" /></td>
                      <td className="py-3 px-4"><Skeleton className="h-6 w-20" /></td>
                      <td className="py-3 px-4"><Skeleton className="h-4 w-28" /></td>
                    </tr>
                  ))
                ) : filteredLogs && filteredLogs.length > 0 ? (
                  filteredLogs.slice(0, 10).map((log) => (
                    <tr key={log.id} className="border-b border-border hover:bg-secondary/50" data-testid={`audit-log-${log.id}`}>
                      <td className="py-3 px-4 text-sm">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-semibold">
                            {log.userName.split(" ").map(n => n[0]).join("").toUpperCase()}
                          </div>
                          <span className="text-sm font-medium">{log.userEmail}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${getActionColor(log.action)}`}>
                          {log.action}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm">{log.resource}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${getStatusColor(log.status)}`}>
                          {log.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{log.ipAddress}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-muted-foreground" data-testid="text-no-logs">
                      No audit logs found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {filteredLogs && filteredLogs.length > 10 && (
            <div className="flex items-center justify-between mt-6">
              <p className="text-sm text-muted-foreground">
                Showing 1-10 of {filteredLogs.length} logs
              </p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled data-testid="button-prev-page">
                  Previous
                </Button>
                <Button variant="outline" size="sm" data-testid="button-next-page">
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
