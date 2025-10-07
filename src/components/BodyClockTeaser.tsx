import { Clock, Sun, Moon, Zap, Target, BatteryLow, Battery, BatteryFull } from 'lucide-react';

export const BodyClockTeaser = () => {
  const timeSlots = [
    { time: '3pm', label: 'Cortisol Regulates', activity: '1hr Post-Sleep', icon: Sun, intensity: 20 },
    { time: '3pm', label: 'High Focus', activity: '4hrs Post-Sleep', icon: Target, intensity: 100 },
    { time: '3pm', label: 'Energy Dip', activity: '8hrs Post-Sleep', icon: Zap, intensity: 60 },
    { time: '3pm', label: 'Second Peak', activity: '12hrs Post-Sleep', icon: Zap, intensity: 80 },
    { time: '3pm', label: 'Wind Down', activity: '16hrs Post-Sleep', icon: Moon, intensity: 40 }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-background via-muted/10 to-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <div className="inline-flex items-center space-x-2 bg-electric-blue/10 text-electric-blue px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Clock className="w-4 h-4" />
              <span>Body Clock Interface</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-rubik">
              <span className="text-gradient">Not All Hours Are Created Equal</span>
            </h2>
            <div className="text-lg text-muted-foreground max-w-3xl mx-auto space-y-4">
              <p className="font-rubik">The body behaves differently through the day, yet most trackers don't account for this.</p>
              <p className="font-medium text-foreground font-rubik">SPiR's Body Clock Interface changes that.</p>
              <p className="font-rubik">We make your Mobile Calendar compatible with your energy so you can schedule your day properly.</p>
              <p className="font-medium text-primary font-rubik">Prevent burnout while maximizing productivity</p>
            </div>
          </div>

          <div className="relative">
            {/* Circadian Rhythm Visualization - Compact 2-line layout */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-6">
              {timeSlots.map((slot, index) => {
                const Icon = slot.icon;
                return (
                  <div key={slot.time} className="relative">
                    <div className={`bg-card/50 border border-border/50 rounded-lg p-3 text-center transition-all duration-300 hover:border-electric-blue/50 ${slot.intensity > 70 ? 'bg-electric-blue/5' : slot.intensity < 50 ? 'bg-muted/20' : 'bg-card/30'}`}>
                      <div className="flex justify-center mb-2">
                        <Icon className={`w-5 h-5 ${slot.intensity > 70 ? 'text-electric-blue' : slot.intensity < 50 ? 'text-muted-foreground' : 'text-foreground'}`} />
                      </div>
                      <div className="text-sm font-bold text-foreground mb-1 font-rubik">{slot.label}</div>
                      <div className="text-xs text-electric-blue font-medium font-rubik">{slot.activity}</div>
                      <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground font-rubik">
                        <Battery className="w-4 h-4 text-red-500" />
                        <BatteryLow className="w-4 h-4 text-orange-500" />
                        <BatteryFull className="w-4 h-4 text-green-500" />
                      </div>
                      
                      {/* Energy Level Bar */}
                      <div className="mt-2">
                        <div className="w-full bg-secondary/50 h-1 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-1000 rounded-full ${slot.intensity > 70 ? 'bg-electric-blue' : slot.intensity < 50 ? 'bg-muted-foreground' : 'bg-aqua'}`}
                            style={{ width: `${slot.intensity}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-6">
                SPiR tracks your personal circadian patterns and recommends optimal timing for different activities
              </p>
              <button 
                className="btn-hero"
                onClick={() => window.location.href = '/quiz'}
              >
                Take Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};