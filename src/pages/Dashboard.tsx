import { Linkedin, Film, Image, Lightbulb, TrendingUp, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useContent } from '@/contexts/ContentContext';

const Dashboard = () => {
  const { linkedinContent, reelsContent, instaPostContent, generalIdeas } = useContent();

  const stats = [
    {
      title: 'LinkedIn Content',
      count: linkedinContent.length,
      icon: Linkedin,
      link: '/dashboard/linkedin',
      color: 'bg-blue-500',
    },
    {
      title: 'Reels Content',
      count: reelsContent.length,
      icon: Film,
      link: '/dashboard/reels',
      color: 'bg-pink-500',
    },
    {
      title: 'Insta Posts',
      count: instaPostContent.length,
      icon: Image,
      link: '/dashboard/insta-post',
      color: 'bg-purple-500',
    },
    {
      title: 'General Ideas',
      count: generalIdeas.length,
      icon: Lightbulb,
      link: '/dashboard/general-ideas',
      color: 'bg-amber-500',
    },
  ];

  const totalContent = linkedinContent.length + reelsContent.length + instaPostContent.length + generalIdeas.length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">Welcome back!</h2>
        <p className="text-muted-foreground mt-1">Here's an overview of your content planning</p>
      </div>

      {/* Overview Card */}
      <Card className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Content Ideas</p>
              <p className="text-4xl font-bold text-primary mt-1">{totalContent}</p>
            </div>
            <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.title} to={stat.link}>
            <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer group">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                  {stat.title}
                </CardTitle>
                <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{stat.count}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.count === 1 ? 'idea' : 'ideas'} saved
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Quick Start
          </CardTitle>
          <CardDescription>
            Start planning your content by selecting a platform from the sidebar
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <Link
                key={stat.title}
                to={stat.link}
                className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-accent transition-colors"
              >
                <div className={`w-8 h-8 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <stat.icon className="w-4 h-4 text-white" />
                </div>
                <span className="font-medium text-sm">{stat.title}</span>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
