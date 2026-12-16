import { useEffect, useState, type FormEvent } from "react";
import {
  superAdminApi,
  type TeamMember,
  type TeamRole,
} from "@/api/superadmin";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TableSkeleton } from "@/components/shared/SkeletonLoader";
import { EmptyState } from "@/components/shared/EmptyState";
import { ConfirmDialog } from "@/components/shared/ConfirmDialog";
import { MailPlus, RefreshCw, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";

const ROLE_LABELS: Record<TeamRole, string> = {
  "super-admin": "Super Admin",
  operator: "Operator",
};

const ROLE_DESCRIPTIONS: Record<TeamRole, string> = {
  "super-admin":
    "Full platform access, including instructors, staff, revenue and settings.",
  operator: "Read-only staff: can view courses and users, no analytics.",
};

const apiErrorMessage = (error: unknown, fallback: string) => {
  const message =
    typeof error === "object" && error !== null && "response" in error
      ? (error as { response?: { data?: { error?: string } } }).response?.data
          ?.error
      : undefined;
  return message || fallback;
};

const AdminTeam = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviting, setInviting] = useState(false);
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<TeamRole>("operator");

  const [busyId, setBusyId] = useState<string | null>(null);
  const [removeTarget, setRemoveTarget] = useState<TeamMember | null>(null);

  useEffect(() => {
    superAdminApi
      .getTeam()
      .then((data) => setMembers(Array.isArray(data) ? data : []))
      .catch(() => toast.error("Failed to load admin team"))
      .finally(() => setLoading(false));
  }, []);

  const upsert = (member: TeamMember) =>
    setMembers((current) => [
      member,
      ...current.filter((m) => m.id !== member.id),
    ]);

  const filtered = members.filter((m) => {
    const q = search.toLowerCase();
    return (
      m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q)
    );
  });

  const superAdminCount = members.filter(
    (m) => m.role === "super-admin" && m.inviteStatus === "accepted",
  ).length;
  const operatorCount = members.filter((m) => m.role === "operator").length;
  const pendingCount = members.filter((m) => m.inviteStatus === "pending").length;

  const handleInvite = async (e: FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) {
      toast.error("Enter the team member's name and email.");
      return;
    }
    setInviting(true);
    try {
      const result = await superAdminApi.inviteTeamMember(
        inviteName.trim(),
        inviteEmail.trim(),
        inviteRole,
      );
      upsert(result.member);
      setInviteName("");
      setInviteEmail("");
      setInviteRole("operator");
      setInviteOpen(false);
      toast.success(result.message);
    } catch (error) {
      toast.error(apiErrorMessage(error, "Failed to send invite"));
    } finally {
      setInviting(false);
    }
  };

  const handleResend = async (member: TeamMember) => {
    setBusyId(member.id);
    try {
      const result = await superAdminApi.inviteTeamMember(
        member.name,
        member.email,
        member.role,
      );
      upsert(result.member);
      toast.success(result.message);
    } catch (error) {
      toast.error(apiErrorMessage(error, "Failed to resend invite"));
    } finally {
      setBusyId(null);
    }
  };

  const handleRoleChange = async (member: TeamMember, role: TeamRole) => {
    if (role === member.role) return;
    setBusyId(member.id);
    try {
      const updated = await superAdminApi.updateTeamMemberRole(member.id, role);
      setMembers((current) =>
        current.map((m) => (m.id === updated.id ? updated : m)),
      );
      toast.success(`${member.name} is now ${ROLE_LABELS[role]}`);
    } catch (error) {
      toast.error(apiErrorMessage(error, "Failed to change role"));
    } finally {
      setBusyId(null);
    }
  };

  const handleRemove = async () => {
    if (!removeTarget) return;
    const target = removeTarget;
    setRemoveTarget(null);
    setBusyId(target.id);
    try {
      const result = await superAdminApi.removeTeamMember(target.id);
      setMembers((current) => current.filter((m) => m.id !== target.id));
      toast.success(result.message);
    } catch (error) {
      toast.error(apiErrorMessage(error, "Failed to remove team member"));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Team</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Invite and manage super admins and operators
          </p>
        </div>
        <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
          <DialogTrigger asChild>
            <Button className="w-full sm:w-auto">
              <MailPlus className="h-4 w-4 mr-2" />
              Invite Team Member
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite Team Member</DialogTitle>
              <DialogDescription>
                They will receive an email link to set their password. The
                link expires in 7 days.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleInvite} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="team-invite-name">Name</Label>
                <Input
                  id="team-invite-name"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="Jane Doe"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="team-invite-email">Email</Label>
                <Input
                  id="team-invite-email"
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="jane@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label>Role</Label>
                <Select
                  value={inviteRole}
                  onValueChange={(v: TeamRole) => setInviteRole(v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="operator">Operator</SelectItem>
                    <SelectItem value="super-admin">Super Admin</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  {ROLE_DESCRIPTIONS[inviteRole]}
                </p>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={inviting}>
                  {inviting ? "Sending..." : "Send Invite"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Active Super Admins</p>
            <p className="text-2xl font-bold">{superAdminCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Operators</p>
            <p className="text-2xl font-bold">{operatorCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground">Pending Invites</p>
            <p className="text-2xl font-bold">{pendingCount}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search team..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          {loading ? (
            <TableSkeleton />
          ) : !filtered.length ? (
            <EmptyState
              title="No team members found"
              description="Invite a super admin or operator to get started."
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Member</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((member) => {
                  const busy = busyId === member.id;
                  const pending = member.inviteStatus === "pending";
                  const expired =
                    pending &&
                    !!member.inviteExpiresAt &&
                    new Date(member.inviteExpiresAt) < new Date();
                  return (
                    <TableRow key={member.id}>
                      <TableCell>
                        <p className="font-medium text-sm">
                          {member.name}
                          {member.isSelf && (
                            <span className="ml-2 text-xs text-muted-foreground">
                              (you)
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {member.email}
                        </p>
                      </TableCell>
                      <TableCell className="min-w-[150px]">
                        {member.isSelf ? (
                          <Badge variant="secondary">
                            {ROLE_LABELS[member.role]}
                          </Badge>
                        ) : (
                          <Select
                            value={member.role}
                            disabled={busy}
                            onValueChange={(v: TeamRole) =>
                              handleRoleChange(member, v)
                            }
                          >
                            <SelectTrigger className="h-8 w-[140px]">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="super-admin">
                                Super Admin
                              </SelectItem>
                              <SelectItem value="operator">Operator</SelectItem>
                            </SelectContent>
                          </Select>
                        )}
                      </TableCell>
                      <TableCell>
                        {pending ? (
                          <Badge variant={expired ? "destructive" : "outline"}>
                            {expired ? "Invite expired" : "Invite pending"}
                          </Badge>
                        ) : (
                          <Badge>Active</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(member.joinedAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          {pending && (
                            <Button
                              variant="ghost"
                              size="icon"
                              disabled={busy}
                              onClick={() => handleResend(member)}
                              title="Resend invite"
                            >
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                          )}
                          {!member.isSelf && (
                            <Button
                              variant="ghost"
                              size="icon"
                              disabled={busy}
                              onClick={() => setRemoveTarget(member)}
                              title={pending ? "Revoke invite" : "Remove member"}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <ConfirmDialog
        open={!!removeTarget}
        onOpenChange={() => setRemoveTarget(null)}
        title={
          removeTarget?.inviteStatus === "pending"
            ? "Revoke Invitation"
            : "Remove Team Member"
        }
        description={
          removeTarget?.inviteStatus === "pending"
            ? `The invitation link sent to ${removeTarget?.email} will stop working.`
            : `${removeTarget?.name} will immediately lose access to the admin dashboard.`
        }
        confirmLabel={
          removeTarget?.inviteStatus === "pending" ? "Revoke" : "Remove"
        }
        onConfirm={handleRemove}
      />
    </div>
  );
};

export default AdminTeam;
