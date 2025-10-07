import { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { QuizResults, QuizResponse } from '@/types/quiz';
import html2canvas from 'html2canvas';
import { 
  Download, Sun, Moon, Sunset, Dumbbell, Droplets, Coffee, 
  Utensils, Apple, Book, Brain, Heart, Zap, Timer, Target,
  RotateCcw, Activity, Waves, Bed, CheckSquare, Calendar,
  ThermometerSun, Lightbulb, Headphones, Smartphone, Users,
  Briefcase, PlusCircle, Play, Volume2, Palette, FileText,
  Car, Soup, Pill, Gauge, Battery, AlertTriangle, User
} from 'lucide-react';

interface LoadoutGeneratorProps {
  results: QuizResults;
  responses: QuizResponse[];
  isOpen: boolean;
  onClose: () => void;
}

export const LoadoutGenerator = ({ results, responses, isOpen, onClose }: LoadoutGeneratorProps) => {
  const [userName, setUserName] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const loadoutRef = useRef<HTMLDivElement>(null);

  // Get chronotype based on wake time (Recovery Question 3: sleep-chronotype)
  const getChronotype = () => {
    const wakeTimeResponse = responses.find(r => r.questionId === 'sleep-chronotype');
    const wakeTimeValue = wakeTimeResponse?.answer || 3;
    
    // Map wake time values to chronotypes
    if (wakeTimeValue >= 4) return { type: 'Early Bird', icon: Sun, color: 'bg-orange-500', startHour: 4 };
    if (wakeTimeValue === 3) return { type: 'Third Bird', icon: Sunset, color: 'bg-purple-500', startHour: 6 };
    return { type: 'Night Owl', icon: Moon, color: 'bg-blue-500', startHour: 8 };
  };

  const getTimeSlots = () => {
    const chronotype = getChronotype();
    const startHour = chronotype.startHour;
    
    return Array.from({ length: 24 }, (_, i) => {
      const hour = (startHour + i) % 24;
      const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
      const ampm = hour < 12 ? 'AM' : 'PM';
      return { hour, displayHour, ampm, slotId: i };
    });
  };

  // Define habit categories with their icons based on actual habit lists
  const habitIcons = {
    // Morning habits (Wake Up + 1st Wind)
    'rehydrate': Droplets,
    'build-spir-loadout': Target,
    'morning-stretch': User,
    'self-gathering': Brain,
    'get-sunlight': Sun,
    'morning-walking': Activity,
    'high-protein-first-meal': Apple,
    
    // Midday habits (Mid Day Dip + 2nd Wind)
    'spir-sounds': Headphones,
    'hydrate': Droplets,
    'midday-salad': Utensils,
    'high-protein-lunch': Soup,
    'afternoon-probiotic': Pill,
    'mindful-dinner': Heart,
    'get-sunlight-afternoon': Sun,
    'post-lunch-walking': Activity,
    'brain-cooldown': Brain,
    'final-meal': Utensils,
    
    // Unwind habits
    'stretch': User,
    'post-dinner-walking': Activity,
    'review-schedule': Calendar,
    'evening-probiotic': Pill,
    'map-next-day': FileText,
    'pre-bed-routine': Bed,
    'cool-room-temp': ThermometerSun,
    'warm-shower': Droplets,
    'spir-breathing': Waves,
    'alcohol-avoided': AlertTriangle,
    'hydrations-completed': CheckSquare
  };

  // Define habits by time blocks (based on actual habit lists)
  const habitsByTimeBlock = {
    'wake-up': ['rehydrate', 'build-spir-loadout'],
    '1st-wind': ['morning-stretch', 'self-gathering', 'get-sunlight', 'morning-walking', 'high-protein-first-meal'],
    'mid-day-dip': ['spir-sounds', 'hydrate', 'midday-salad', 'high-protein-lunch', 'afternoon-probiotic'],
    '2nd-wind': ['mindful-dinner', 'get-sunlight-afternoon', 'post-lunch-walking', 'brain-cooldown', 'final-meal'],
    'unwind': ['stretch', 'post-dinner-walking', 'review-schedule', 'evening-probiotic', 'map-next-day', 'pre-bed-routine', 'cool-room-temp', 'warm-shower', 'spir-breathing', 'alcohol-avoided', 'hydrations-completed']
  };

  const handleGenerate = async () => {
    if (!userName.trim()) return;
    
    setIsGenerating(true);
    
    setTimeout(async () => {
      if (loadoutRef.current) {
        try {
          const canvas = await html2canvas(loadoutRef.current, {
            backgroundColor: '#ffffff',
            scale: 2,
            useCORS: true,
          });
          
          const link = document.createElement('a');
          link.download = `${userName}-spir-loadout.png`;
          link.href = canvas.toDataURL();
          link.click();
        } catch (error) {
          console.error('Error generating image:', error);
        }
      }
      setIsGenerating(false);
    }, 500);
  };

  const chronotype = getChronotype();
  const timeSlots = getTimeSlots();
  const ChronotypeIcon = chronotype.icon;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Generate Your Custom SPiR Loadout</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Your Name</Label>
            <Input
              id="name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter your name"
            />
          </div>
          
          {userName && (
            <div 
              ref={loadoutRef}
              className="bg-white rounded-lg overflow-hidden"
              style={{ width: '1000px', height: '700px' }}
            >
              {/* Header with user name */}
              <div className="bg-blue-600 text-white p-4">
                <div className="bg-red-500 text-white px-4 py-2 rounded text-center font-bold text-lg">
                  {userName.toUpperCase()}'S DAILY LOADOUT
                </div>
              </div>
              
              <div className="flex h-full bg-gray-100">
                {/* Left Sidebar - Time slots with chronotype */}
                <div className="flex">
                  {/* Chronotype indicator */}
                  <div className={`${chronotype.color} text-white flex flex-col items-center justify-center w-16 text-xs font-bold`}>
                    <div className="transform -rotate-90 whitespace-nowrap">
                      {chronotype.type.toUpperCase()}
                    </div>
                  </div>
                  
                  {/* Time slots - showing every 2 hours */}
                  <div className="bg-red-500 flex flex-col justify-between py-4 w-8">
                    {timeSlots.filter((_, i) => i % 2 === 0).map((slot, index) => (
                      <div key={index} className="bg-red-600 text-white text-xs text-center py-1 mx-1 rounded font-bold">
                        {slot.displayHour}{slot.ampm}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Main Schedule Area */}
                <div className="flex-1 p-4 space-y-2">
                  {/* Activity blocks */}
                  <div className="bg-orange-400 text-white p-3 rounded font-bold text-center">
                    GYM
                  </div>
                  
                  <div className="bg-blue-500 text-white p-2 rounded font-bold text-center text-sm">
                    DAY PREP
                  </div>
                  
                  <div className="bg-purple-600 text-white p-8 rounded font-bold text-center text-lg">
                    WORK
                  </div>
                  
                  <div className="bg-yellow-600 text-white p-2 rounded font-bold text-center">
                    LUNCH
                  </div>
                  
                  <div className="bg-blue-500 text-white p-3 rounded font-bold text-center">
                    WIND DOWN
                  </div>
                </div>

                {/* Energy Zones Column */}
                <div className="w-32 bg-white border-l-2 border-gray-300">
                  <div className="space-y-4 py-4">
                    <div className="bg-blue-400 text-white text-center py-3 mx-2 rounded">
                      <div className="text-xs font-bold">WAKE</div>
                      <div className="text-xs font-bold">UP</div>
                      <div className="text-lg">⬆</div>
                    </div>
                    
                    <div className="bg-green-500 text-white text-center py-6 mx-2 rounded">
                      <div className="text-xs font-bold">1ST</div>
                      <div className="text-xs font-bold">WIND</div>
                      <div className="text-lg">⬆</div>
                      <div className="text-xs mt-2">ENERGY ZONES</div>
                    </div>
                    
                    <div className="bg-blue-400 text-white text-center py-4 mx-2 rounded">
                      <div className="text-xs font-bold">MID</div>
                      <div className="text-xs font-bold">DAY</div>
                      <div className="text-xs font-bold">DIP</div>
                      <div className="text-lg">⬇</div>
                    </div>
                    
                    <div className="bg-green-500 text-white text-center py-6 mx-2 rounded">
                      <div className="text-xs font-bold">2ND</div>
                      <div className="text-xs font-bold">WIND</div>
                      <div className="text-lg">⬆</div>
                      <div className="text-lg">⬇</div>
                    </div>
                    
                    <div className="bg-blue-400 text-white text-center py-3 mx-2 rounded">
                      <div className="text-xs font-bold">UNWIND</div>
                    </div>
                  </div>
                </div>

                {/* Right Sidebar - Time Blocks and Habit Icons */}
                <div className="w-48 bg-gray-700 flex flex-col">
                  {/* Header */}
                  <div className="text-white text-xs text-center p-2 font-bold border-b border-gray-600">
                    Open the SPiRapp for more details
                  </div>
                  
                  {/* Time Block Sections */}
                  <div className="flex-1 p-2 space-y-3">
                    {/* Wake Up Section */}
                    <div>
                      <div className="text-white text-xs font-bold mb-2 text-center">
                        WAKE UP
                      </div>
                      <div className="grid grid-cols-4 gap-1">
                        {habitsByTimeBlock['wake-up'].map((habitKey, index) => {
                          const IconComponent = habitIcons[habitKey as keyof typeof habitIcons];
                          return (
                            <div key={index} className="bg-white p-1 rounded flex items-center justify-center w-6 h-6">
                              <IconComponent className="w-3 h-3 text-gray-700" />
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* 1st Wind Section */}
                    <div>
                      <div className="text-white text-xs font-bold mb-2 text-center">
                        1ST WIND
                      </div>
                      <div className="grid grid-cols-4 gap-1">
                        {habitsByTimeBlock['1st-wind'].map((habitKey, index) => {
                          const IconComponent = habitIcons[habitKey as keyof typeof habitIcons];
                          return (
                            <div key={index} className="bg-white p-1 rounded flex items-center justify-center w-6 h-6">
                              <IconComponent className="w-3 h-3 text-gray-700" />
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Mid Day Dip Section */}
                    <div>
                      <div className="text-white text-xs font-bold mb-2 text-center">
                        MID DAY DIP
                      </div>
                      <div className="grid grid-cols-4 gap-1">
                        {habitsByTimeBlock['mid-day-dip'].map((habitKey, index) => {
                          const IconComponent = habitIcons[habitKey as keyof typeof habitIcons];
                          return (
                            <div key={index} className="bg-white p-1 rounded flex items-center justify-center w-6 h-6">
                              <IconComponent className="w-3 h-3 text-gray-700" />
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* 2nd Wind Section */}
                    <div>
                      <div className="text-white text-xs font-bold mb-2 text-center">
                        2ND WIND
                      </div>
                      <div className="grid grid-cols-4 gap-1">
                        {habitsByTimeBlock['2nd-wind'].map((habitKey, index) => {
                          const IconComponent = habitIcons[habitKey as keyof typeof habitIcons];
                          return (
                            <div key={index} className="bg-white p-1 rounded flex items-center justify-center w-6 h-6">
                              <IconComponent className="w-3 h-3 text-gray-700" />
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Unwind Section */}
                    <div>
                      <div className="text-white text-xs font-bold mb-2 text-center">
                        UNWIND
                      </div>
                      <div className="grid grid-cols-4 gap-1">
                        {habitsByTimeBlock['unwind'].map((habitKey, index) => {
                          const IconComponent = habitIcons[habitKey as keyof typeof habitIcons];
                          return (
                            <div key={index} className="bg-white p-1 rounded flex items-center justify-center w-6 h-6">
                              <IconComponent className="w-3 h-3 text-gray-700" />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Edge - Protocol indicator */}
                <div className="bg-orange-500 text-white w-8 flex items-center justify-center">
                  <div className="transform rotate-90 text-xs font-bold whitespace-nowrap">
                    LOADOUT / PROTOCOL
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div className="flex gap-2">
            <Button 
              onClick={handleGenerate} 
              disabled={!userName.trim() || isGenerating}
              className="flex-1"
            >
              {isGenerating ? (
                'Generating...'
              ) : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Generate & Download Loadout
                </>
              )}
            </Button>
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};