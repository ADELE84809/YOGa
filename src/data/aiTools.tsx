import { Link } from 'react-router-dom';
import {
  Activity,
  Brain,
  Eye,
  Heart,
  Moon,
  Target,
  TrendingUp,
  Wind,
  Zap,
  Dumbbell,
  Calendar,
  Sparkles,
  Gauge,
  Timer,
  FlaskConical,
} from 'lucide-react';

export const aiTools = [
  {
    id: 'ai-yoga-coach',
    name: 'Yoga practice planner',
    icon: Sparkles,
    desc: 'Get a personalized wellness profile and practice plan',
    route: '/ai-yoga-coach',
    color: 'sage',
  },
  {
    id: 'exercise-intelligence',
    name: 'Exercise Intelligence',
    icon: Brain,
    desc: 'Find exercises that match your goals',
    route: '/exercise-intelligence',
    color: 'ocean',
  },
  {
    id: 'movement-visualizer',
    name: 'Movement Visualizer',
    icon: Eye,
    desc: 'Interactive movement laboratory with virtual human',
    route: '/movement-visualizer',
    color: 'sage',
  },
  {
    id: 'posture-lab',
    name: 'Posture Lab',
    icon: Activity,
    desc: 'Explore posture and movement prompts',
    route: '/posture-lab',
    color: 'ocean',
  },
  {
    id: 'flexibility-lab',
    name: 'Flexibility Lab',
    icon: TrendingUp,
    desc: 'Test your flexibility and get targeted routines',
    route: '/flexibility-lab',
    color: 'sage',
  },
  {
    id: 'mobility-lab',
    name: 'Mobility Lab',
    icon: Dumbbell,
    desc: 'Rate joint mobility and get improvement plans',
    route: '/mobility-lab',
    color: 'ocean',
  },
  {
    id: 'breathing-lab',
    name: 'Breathing Lab',
    icon: Wind,
    desc: 'Interactive breathing sessions with visual guide',
    route: '/breathing-lab',
    color: 'sage',
  },
  {
    id: 'meditation-studio',
    name: 'Meditation Studio',
    icon: Moon,
    desc: 'Personalized meditation sessions',
    route: '/meditation-studio',
    color: 'ocean',
  },
  {
    id: 'wellness-assessment',
    name: 'Wellness Assessment',
    icon: Gauge,
    desc: 'Comprehensive wellness evaluation',
    route: '/wellness-assessment',
    color: 'sage',
  },
  {
    id: 'routine-builder',
    name: 'Daily Routine Builder',
    icon: Calendar,
    desc: 'Build your perfect daily wellness routine',
    route: '/routine-builder',
    color: 'ocean',
  },
  {
    id: 'habit-intelligence',
    name: 'Habit Intelligence',
    icon: Target,
    desc: 'Track and analyze your wellness habits',
    route: '/habit-intelligence',
    color: 'sage',
  },
  {
    id: 'recovery-lab',
    name: 'Recovery Lab',
    icon: Heart,
    desc: 'Get personalized recovery recommendations',
    route: '/recovery-lab',
    color: 'ocean',
  },
  {
    id: 'sleep-studio',
    name: 'Sleep Studio',
    icon: Moon,
    desc: 'Evening wind-down routines for better rest',
    route: '/sleep-studio',
    color: 'sage',
  },
  {
    id: 'focus-studio',
    name: 'Focus Studio',
    icon: Zap,
    desc: 'Focus timer with breathing and movement breaks',
    route: '/focus-studio',
    color: 'ocean',
  },
  {
    id: 'nutrition',
    name: 'Nutrition Education',
    icon: FlaskConical,
    desc: 'Learn wellness nutrition fundamentals',
    route: '/nutrition',
    color: 'sage',
  },
  {
    id: 'wellness-score',
    name: 'Wellness Score',
    icon: Gauge,
    desc: 'Transparent score from your real data',
    route: '/wellness-score',
    color: 'ocean',
  },
  {
    id: 'progress-intelligence',
    name: 'Progress Intelligence',
    icon: TrendingUp,
    desc: 'Insights from your actual activity',
    route: '/progress-intelligence',
    color: 'sage',
  },
  {
    id: 'goal-planner',
    name: 'Goal Planner',
    icon: Target,
    desc: 'Plan milestones and weekly targets',
    route: '/goal-planner',
    color: 'ocean',
  },
  {
    id: 'session-builder',
    name: 'Personalized Session Builder',
    icon: Timer,
    desc: 'Build a custom session from the exercise database',
    route: '/session-builder',
    color: 'sage',
  },
  {
    id: 'globalyoga-ai',
    name: 'Practice assistant',
    icon: Brain,
    desc: 'Use saved check-ins and goals to plan your next session',
    route: '/globalyoga-ai',
    color: 'ocean',
  },
];

export function ToolCard({ tool }: { tool: (typeof aiTools)[0] }) {
  const Icon = tool.icon;
  const colorMap: Record<string, string> = {
    sage: 'border-sage-200 hover:border-sage-400 text-sage-600',
    ocean: 'border-ocean-200 hover:border-ocean-400 text-ocean-600',
  };
  return (
    <Link to={tool.route} className={`glass-card p-5 group block ${colorMap[tool.color] || colorMap.sage}`}>
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-sage-50 group-hover:bg-sage-100 transition-colors">
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-ink-800 text-lg leading-tight group-hover:text-sage-700 transition-colors">
            {tool.name}
          </h3>
          <p className="text-ink-400 text-sm mt-1 leading-relaxed">{tool.desc}</p>
        </div>
      </div>
    </Link>
  );
}
