import { ArrowLeft, TrendingUp, Award, UserX, BarChart2 } from 'lucide-react';
import { AppHeader } from './AppHeader';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { useNav } from '../App';
import { getSubjectById, getSubjectMetrics } from './data';

interface Props {
  subjectId: string;
  mode: 'a' | 'b';
}

const PIE_COLORS = ['#059669', '#DC2626', '#D97706'];

export function MetricsScreen({ subjectId, mode }: Props) {
  const { goBack } = useNav();
  const subject = getSubjectById(subjectId);
  const metrics = getSubjectMetrics(subjectId);

  if (!subject) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Disciplina não encontrada.</p>
      </div>
    );
  }

  const pieData = [
    { name: 'Aprovação', value: metrics.approvalRate },
    { name: 'Reprovação', value: metrics.failureRate },
    { name: 'Desistência', value: metrics.withdrawalRate },
  ];

  const statCards = [
    {
      icon: TrendingUp,
      label: 'Taxa de Aprovação',
      value: `${metrics.approvalRate}%`,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      sub: 'Média dos últimos 5 semestres',
    },
    {
      icon: UserX,
      label: 'Taxa de Reprovação',
      value: `${metrics.failureRate}%`,
      color: 'text-destructive',
      bg: 'bg-red-50',
      sub: 'Inclui reprovação por frequência',
    },
    {
      icon: Award,
      label: 'Média Histórica',
      value: metrics.averageGrade.toFixed(1),
      color: 'text-primary',
      bg: 'bg-primary/10',
      sub: 'Nota média dos aprovados',
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AppHeader />

      <main className="flex-1 px-4 py-6 max-w-3xl mx-auto w-full">
        <button
          onClick={goBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-5 transition-colors text-sm"
        >
          <ArrowLeft size={16} />
          Voltar
        </button>

        <div className="mb-4">
          <p className="text-xs text-muted-foreground" style={{ fontFamily: 'monospace' }}>{subject.code}</p>
          <div className="flex items-center gap-2">
            <BarChart2 size={18} className="text-primary" />
            <h1 className="text-foreground" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
              {subject.name} — Métricas
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          {statCards.map(card => {
            const Icon = card.icon;
            return (
              <div key={card.label} className="bg-card border border-border rounded-xl p-5 shadow-sm">
                <div className={`w-9 h-9 rounded-lg ${card.bg} flex items-center justify-center mb-3`}>
                  <Icon size={18} className={card.color} />
                </div>
                <p className={card.color} style={{ fontSize: '1.6rem', fontWeight: 700 }}>{card.value}</p>
                <p className="text-foreground text-xs mt-0.5" style={{ fontWeight: 600 }}>{card.label}</p>
                <p className="text-muted-foreground text-xs mt-0.5">{card.sub}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div className="bg-card border border-border rounded-xl shadow-sm p-5">
            <h2 className="text-foreground mb-4" style={{ fontSize: '0.9rem', fontWeight: 600 }}>
              Taxa de Aprovação por Semestre
            </h2>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={metrics.semesterApproval} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
                <XAxis dataKey="semestre" tick={{ fontSize: 10, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 10, fill: '#64748B' }} domain={[50, 100]} />
                <Tooltip
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid rgba(30,58,138,0.12)' }}
                  formatter={(v: number) => [`${v}%`, 'Aprovação']}
                />
                <Line type="monotone" dataKey="taxa" stroke="#1E3A8A" strokeWidth={2} dot={{ fill: '#1E3A8A', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card border border-border rounded-xl shadow-sm p-5">
            <h2 className="text-foreground mb-4" style={{ fontSize: '0.9rem', fontWeight: 600 }}>
              Resultado Geral (%)
            </h2>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Legend
                  iconSize={10}
                  wrapperStyle={{ fontSize: 11 }}
                  formatter={(value) => <span style={{ color: '#64748B' }}>{value}</span>}
                />
                <Tooltip
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid rgba(30,58,138,0.12)' }}
                  formatter={(v: number) => [`${v}%`]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl shadow-sm p-5">
          <h2 className="text-foreground mb-4" style={{ fontSize: '0.9rem', fontWeight: 600 }}>
            Distribuição de Notas (nº de alunos)
          </h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={metrics.gradeDistribution} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
              <XAxis dataKey="faixa" tick={{ fontSize: 10, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 10, fill: '#64748B' }} />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid rgba(30,58,138,0.12)' }}
                formatter={(v: number) => [v, 'Alunos']}
              />
              <Bar dataKey="quantidade" fill="#2563EB" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-xs text-muted-foreground text-center mt-2">Faixas de nota (0–10)</p>
        </div>
      </main>
    </div>
  );
}
