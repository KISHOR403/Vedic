import { useState } from 'react';
import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import { User, Calendar, Clock, MapPin, FileText, Download, Settings, LogOut, Star, Sparkles } from 'lucide-react';

const mockUser = {
  name: 'Priya Sharma',
  email: 'priya@example.com',
  avatar: '👩🏽',
  birthDetails: {
    date: '1995-03-15',
    time: '10:30',
    place: 'Mumbai, India',
  },
  sunSign: 'Pisces',
  moonSign: 'Taurus',
  ascendant: 'Cancer',
};

const mockReports = [
  { id: 1, name: 'Birth Chart Analysis', date: 'Feb 1, 2026', type: 'Kundli' },
  { id: 2, name: 'Annual Prediction 2026', date: 'Jan 15, 2026', type: 'Varshaphal' },
  { id: 3, name: 'Career Guidance Report', date: 'Jan 10, 2026', type: 'Career' },
];

const mockConsultations = [
  { id: 1, astrologer: 'Pandit Rajesh', date: 'Jan 25, 2026', type: 'Video', status: 'Completed' },
  { id: 2, astrologer: 'Dr. Meera Sharma', date: 'Feb 10, 2026', type: 'Phone', status: 'Upcoming' },
];

const DashboardPage = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Star },
    { id: 'reports', label: 'My Reports', icon: FileText },
    { id: 'consultations', label: 'Consultations', icon: Calendar },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <Layout>
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="glass-card p-6 mb-6">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-cosmic flex items-center justify-center text-4xl mx-auto mb-4">
                    {mockUser.avatar}
                  </div>
                  <h2 className="font-display text-xl font-semibold">{mockUser.name}</h2>
                  <p className="text-muted-foreground text-sm">{mockUser.email}</p>
                </div>
                <div className="section-divider my-6" />
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Sun Sign</span>
                    <span className="text-accent">{mockUser.sunSign}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Moon Sign</span>
                    <span className="text-accent">{mockUser.moonSign}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Ascendant</span>
                    <span className="text-accent">{mockUser.ascendant}</span>
                  </div>
                </div>
              </div>

              <nav className="glass-card p-4 space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      activeTab === tab.id
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    {tab.label}
                  </button>
                ))}
                <div className="section-divider my-4" />
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-destructive hover:bg-destructive/10 transition-all">
                  <LogOut className="w-5 h-5" />
                  Sign Out
                </button>
              </nav>
            </motion.aside>

            {/* Main Content */}
            <motion.main
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-3"
            >
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Welcome Card */}
                  <div className="glass-card p-8 bg-gradient-to-r from-primary/20 to-accent/10">
                    <div className="flex items-center gap-4 mb-4">
                      <Sparkles className="w-8 h-8 text-accent" />
                      <div>
                        <h1 className="font-display text-2xl font-bold">Welcome back, {mockUser.name.split(' ')[0]}!</h1>
                        <p className="text-muted-foreground">Your cosmic journey continues...</p>
                      </div>
                    </div>
                    <p className="text-foreground/80">
                      Today's energy is favorable for new beginnings. The Moon in your 5th house 
                      encourages creativity and self-expression.
                    </p>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="glass-card p-6 text-center">
                      <div className="text-3xl font-display font-bold text-gradient-gold mb-1">3</div>
                      <div className="text-sm text-muted-foreground">Reports Generated</div>
                    </div>
                    <div className="glass-card p-6 text-center">
                      <div className="text-3xl font-display font-bold text-gradient-cosmic mb-1">2</div>
                      <div className="text-sm text-muted-foreground">Consultations</div>
                    </div>
                    <div className="glass-card p-6 text-center">
                      <div className="text-3xl font-display font-bold text-gradient-aurora mb-1">1</div>
                      <div className="text-sm text-muted-foreground">Upcoming Session</div>
                    </div>
                  </div>

                  {/* Birth Details */}
                  <div className="glass-card p-6">
                    <h3 className="font-display text-lg font-semibold mb-4">Your Birth Details</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-primary" />
                        <div>
                          <div className="text-xs text-muted-foreground">Date of Birth</div>
                          <div className="font-medium">{mockUser.birthDetails.date}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-primary" />
                        <div>
                          <div className="text-xs text-muted-foreground">Time of Birth</div>
                          <div className="font-medium">{mockUser.birthDetails.time}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-primary" />
                        <div>
                          <div className="text-xs text-muted-foreground">Place of Birth</div>
                          <div className="font-medium">{mockUser.birthDetails.place}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'reports' && (
                <div className="glass-card p-6">
                  <h2 className="font-display text-xl font-semibold mb-6">My Reports</h2>
                  <div className="space-y-4">
                    {mockReports.map((report) => (
                      <div key={report.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-4">
                          <FileText className="w-8 h-8 text-primary" />
                          <div>
                            <h4 className="font-medium">{report.name}</h4>
                            <p className="text-sm text-muted-foreground">{report.type} • {report.date}</p>
                          </div>
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition-colors">
                          <Download className="w-4 h-4" />
                          Download
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'consultations' && (
                <div className="glass-card p-6">
                  <h2 className="font-display text-xl font-semibold mb-6">Consultation History</h2>
                  <div className="space-y-4">
                    {mockConsultations.map((consultation) => (
                      <div key={consultation.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-cosmic flex items-center justify-center text-xl">
                            🧙
                          </div>
                          <div>
                            <h4 className="font-medium">{consultation.astrologer}</h4>
                            <p className="text-sm text-muted-foreground">{consultation.type} • {consultation.date}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          consultation.status === 'Completed' 
                            ? 'bg-accent/20 text-accent' 
                            : 'bg-primary/20 text-primary'
                        }`}>
                          {consultation.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="glass-card p-6">
                  <h2 className="font-display text-xl font-semibold mb-6">Account Settings</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm text-muted-foreground mb-2">Full Name</label>
                      <input
                        type="text"
                        defaultValue={mockUser.name}
                        className="w-full px-4 py-3 rounded-lg bg-muted border border-border focus:border-primary outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-muted-foreground mb-2">Email</label>
                      <input
                        type="email"
                        defaultValue={mockUser.email}
                        className="w-full px-4 py-3 rounded-lg bg-muted border border-border focus:border-primary outline-none"
                      />
                    </div>
                    <div className="section-divider" />
                    <h3 className="font-display text-lg font-semibold">Birth Details</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm text-muted-foreground mb-2">Date of Birth</label>
                        <input
                          type="date"
                          defaultValue={mockUser.birthDetails.date}
                          className="w-full px-4 py-3 rounded-lg bg-muted border border-border focus:border-primary outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-muted-foreground mb-2">Time of Birth</label>
                        <input
                          type="time"
                          defaultValue={mockUser.birthDetails.time}
                          className="w-full px-4 py-3 rounded-lg bg-muted border border-border focus:border-primary outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-muted-foreground mb-2">Place of Birth</label>
                        <input
                          type="text"
                          defaultValue={mockUser.birthDetails.place}
                          className="w-full px-4 py-3 rounded-lg bg-muted border border-border focus:border-primary outline-none"
                        />
                      </div>
                    </div>
                    <button className="btn-cosmic">Save Changes</button>
                  </div>
                </div>
              )}
            </motion.main>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default DashboardPage;
