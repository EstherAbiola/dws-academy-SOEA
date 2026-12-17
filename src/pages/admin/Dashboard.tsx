import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { StatsSkeleton } from '@/components/shared/SkeletonLoader';
import { analyticsApi } from '@/api/analytics';
import { Users, BookOpen, UserCheck, Layers, HelpCircle, TrendingUp, DollarSign, Award, ShieldCheck, CheckCircle2, GraduationCap } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import type { DashboardStats } from '@/types/admin';
import { useAuthStore } from '@/stores/authStore';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const formatStat = (value?: number) => (value ?? 0).toLocaleString();
const formatCurrency = (value?: number) =>
  new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', minimumFractionDigits: 0 }).format(value ?? 0);

const Dashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [userGrowth, setUserGrowth] = useState<{ labels: string[]; data: number[] } | null>(null);
  const [enrollmentGrowth, setEnrollmentGrowth] = useState<{ labels: string[]; data: number[] } | null>(null);
  const [popularCourses, setPopularCourses] = useState<{ title: string; enrollments: number }[]>([]);
  const [loading, setLoading] = useState(true);

  const user = useAuthStore((s) => s.user);
  const isSuperAdmin = user?.role === 'super-admin';

  useEffect(() => {
    const asObject = <T,>(value: unknown): T | null =>
      value && typeof value === 'object' ? (value as T) : null;

    Promise.all([
      analyticsApi.getOverview(),
      analyticsApi.getUserGrowth(),
      analyticsApi.getEnrollmentGrowth(),
      analyticsApi.getPopularCourses(),
    ])
      .then(([s, ug, eg, pc]) => {
        setStats(asObject(s));
        setUserGrowth(asObject(ug));
        setEnrollmentGrowth(asObject(eg));
        setPopularCourses(Array.isArray(pc) ? pc : []);
      })
      .catch(() => {
        setStats(null);
        setUserGrowth(null);
        setEnrollmentGrowth(null);
        setPopularCourses([]);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading || !stats)
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <StatsSkeleton />
      </div>
    );

  const superAdminCards = [
    { label: 'Learners', value: formatStat(stats.totalUsers), icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active in the last 7 days', value: formatStat(stats.activeUsers), icon: UserCheck, color: 'text-cyan-600', bg: 'bg-cyan-50' },
    { label: 'Total Admins', value: formatStat(stats.totalAdmins), icon: ShieldCheck, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Total Courses', value: formatStat(stats.totalCourses), icon: BookOpen, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Total Enrollments', value: formatStat(stats.totalEnrollments), icon: TrendingUp, color: 'text-violet-600', bg: 'bg-violet-50' },
    { label: 'Completed Courses', value: formatStat(stats.totalCompleted), icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Total Revenue', value: formatCurrency(stats.totalRevenue), icon: DollarSign, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { label: 'Paid Transactions', value: formatStat(stats.totalPayments), icon: Award, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Total Lessons', value: formatStat(stats.totalLessons), icon: Layers, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Total Quizzes', value: formatStat(stats.totalQuizzes), icon: HelpCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
  ];

  const adminCards = [
    { label: 'Students in My Courses', value: formatStat(stats.totalUsers), icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'My Courses', value: formatStat(stats.totalCourses), icon: BookOpen, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Total Enrollments', value: formatStat(stats.totalEnrollments), icon: TrendingUp, color: 'text-violet-600', bg: 'bg-violet-50' },
    { label: 'Completed', value: formatStat(stats.totalCompleted), icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'My Revenue', value: formatCurrency(stats.totalRevenue), icon: DollarSign, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { label: 'Paid Enrollments', value: formatStat(stats.totalPayments), icon: Award, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Lessons', value: formatStat(stats.totalLessons), icon: Layers, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Quizzes', value: formatStat(stats.totalQuizzes), icon: HelpCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
    { label: 'Active Students', value: formatStat(stats.activeUsers), icon: UserCheck, color: 'text-cyan-600', bg: 'bg-cyan-50' },
  ];

  const operatorCards = [
    { label: 'Students in My Courses', value: formatStat(stats.totalUsers), icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'My Courses', value: formatStat(stats.totalCourses), icon: BookOpen, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Total Enrollments', value: formatStat(stats.totalEnrollments), icon: TrendingUp, color: 'text-violet-600', bg: 'bg-violet-50' },
    { label: 'Completed', value: formatStat(stats.totalCompleted), icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Lessons', value: formatStat(stats.totalLessons), icon: Layers, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Quizzes', value: formatStat(stats.totalQuizzes), icon: HelpCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
    { label: 'Active Students', value: formatStat(stats.activeUsers), icon: UserCheck, color: 'text-cyan-600', bg: 'bg-cyan-50' },
  ];

  const statCards = isSuperAdmin 
    ? superAdminCards 
    : user?.role === "admin" 
      ? adminCards 
      : operatorCards;

  const completionRate = stats.completionRate ?? 0;

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {isSuperAdmin ? 'Platform Overview' : 'My Dashboard'}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {isSuperAdmin
              ? 'Complete overview of the entire School of Events Africa platform'
              : 'Analytics and activity for your courses'}
          </p>
        </div>
        {stats.completionRate !== undefined && (
          <div className="hidden sm:flex flex-col items-end gap-1">
            <span className="text-xs text-muted-foreground">Completion Rate</span>
            <span className="text-2xl font-bold text-emerald-600">{completionRate}%</span>
          </div>
        )}
      </div>

      {isSuperAdmin && stats.programme && (
        <Card className="border-primary/40">
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 space-y-0">
            <CardTitle className="flex items-center gap-2 text-base">
              <GraduationCap className="h-5 w-5" aria-hidden="true" /> Hybrid programme
            </CardTitle>
            <Link to="/dashboard/programme-learners" className="text-sm font-semibold text-amber-700 hover:underline dark:text-primary">
              Open programme learners →
            </Link>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4 lg:grid-cols-5">
            {[
              ['On a programme', formatStat(stats.programme.learners)],
              ['Collected this month', formatCurrency(stats.programme.collectedThisMonth)],
              ['Collected in total', formatCurrency(stats.programme.collected)],
              ['Due in the next 7 days', formatStat(stats.programme.dueThisWeek)],
              ['Paused for missed payment', formatStat(stats.programme.paused)],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-muted/50 p-4">
                <p className="text-[13px] text-muted-foreground">{label}</p>
                <p className="mt-1 text-xl font-extrabold text-foreground">{value}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {statCards.map((s) => (
          <Card key={s.label}>
            <CardContent className="flex items-center gap-4 p-6">
              <div className={`rounded-xl ${s.bg} p-3 ${s.color}`}>
                <s.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="text-2xl font-bold text-foreground">{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {userGrowth && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                {isSuperAdmin ? 'User Signups (6 months)' : 'Enrollments (6 months)'}
              </CardTitle>
            </CardHeader>
            <CardContent className="h-64">
              <Line
                data={{
                  labels: userGrowth.labels,
                  datasets: [
                    {
                      label: isSuperAdmin ? 'New Users' : 'Enrollments',
                      data: userGrowth.data,
                      borderColor: 'hsl(222, 47%, 31%)',
                      backgroundColor: 'hsla(222, 47%, 31%, 0.1)',
                      fill: true,
                      tension: 0.4,
                    },
                  ],
                }}
                options={chartOptions}
              />
            </CardContent>
          </Card>
        )}
        {enrollmentGrowth && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                {isSuperAdmin ? 'Platform Enrollments (6 months)' : 'Course Enrollments (6 months)'}
              </CardTitle>
            </CardHeader>
            <CardContent className="h-64">
              <Line
                data={{
                  labels: enrollmentGrowth.labels,
                  datasets: [
                    {
                      label: 'Enrollments',
                      data: enrollmentGrowth.data,
                      borderColor: 'hsl(142, 50%, 35%)',
                      backgroundColor: 'hsla(142, 50%, 35%, 0.1)',
                      fill: true,
                      tension: 0.4,
                    },
                  ],
                }}
                options={chartOptions}
              />
            </CardContent>
          </Card>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              {isSuperAdmin ? 'Most popular courses' : 'My course activity'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {popularCourses.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No enrolments yet. Popular courses will show here once learners start.
              </p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-10">#</TableHead>
                    <TableHead>Course</TableHead>
                    <TableHead className="text-right">Enrolments</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {popularCourses.slice(0, 8).map((c, i) => (
                    <TableRow key={`${c.title}-${i}`}>
                      <TableCell>{i + 1}</TableCell>
                      <TableCell className="font-medium">{c.title}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant="secondary">{formatStat(c.enrollments)}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent activity</CardTitle>
          </CardHeader>
          <CardContent>
            {!stats.recentActivity?.length ? (
              <p className="py-8 text-center text-sm text-muted-foreground">Nothing yet.</p>
            ) : (
              <ul className="divide-y divide-border">
                {stats.recentActivity.map((a, i) => (
                  <li key={i} className="flex items-start justify-between gap-4 py-3">
                    <div className="min-w-0">
                      <p className="font-medium text-foreground">{a.user}</p>
                      <p className="text-sm text-muted-foreground">{a.activity}</p>
                    </div>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {a.date ? new Date(a.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : ''}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
