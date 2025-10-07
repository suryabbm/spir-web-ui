import html2canvas from 'html2canvas';
import { QuizResults, QuizResponse } from '@/types/quiz';

// Generate "YOUR GIFT" custom loadout image using pure HTML/CSS (no React components)
export const generateCustomLoadoutImage = async (
  name: string,
  results: QuizResults,
  responses: QuizResponse[]
): Promise<string> => {

  // Create a temporary div element in memory
  const tempDiv = document.createElement('div');
  tempDiv.style.position = 'absolute';
  tempDiv.style.left = '-9999px';
  tempDiv.style.top = '-9999px';
  tempDiv.style.width = '1083px';
  tempDiv.style.height = '1300px';
  tempDiv.style.fontFamily = 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial';

  // Create the "YOUR GIFT" loadout HTML structure
  tempDiv.innerHTML = `
    <div style="width: 1083px; height: 1300px; position: relative;">
      <!-- Dark frame -->
      <div style="position: absolute; inset: 0; border-radius: 12px; background: #262626;"></div>

      <!-- Header bar -->
      <div style="position: absolute; left: 0; top: 0; width: 100%; height: 80px; display: flex; align-items: center; justify-content: center; border-radius: 12px 12px 0 0; background: #1F6FEB;">
        <div style="color: white; font-weight: 800; letter-spacing: 0.1em; font-size: 48px; line-height: 1;">YOUR GIFT</div>
      </div>

      <!-- Tan spine (far left) -->
      <div style="position: absolute; left: 0; top: 80px; bottom: 0; width: 40px; display: flex; align-items: center; justify-content: center; background: #c9a270; border-radius: 0 0 0 12px;">
        <div style="writing-mode: vertical-rl; transform: rotate(180deg); color: black; font-weight: 800; font-size: 18px; letter-spacing: 0.05em; text-align: center;">
          DAY 1 - CUSTOM LOADOUT - EARLY BIRD
        </div>
      </div>

      <!-- White board -->
      <div style="position: absolute; left: 40px; right: 24px; top: 90px; bottom: 20px; background: white; border-radius: 8px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); overflow: hidden;"></div>

      <!-- TIME RAIL -->
      <div style="position: absolute; left: 40px; top: 120px; bottom: 28px; width: 56px;">
        <div style="position: absolute; top: 0; transform: translateY(-50%); color: #525252; font-weight: 600;">6AM</div>
        <div style="position: absolute; top: 111px; transform: translateY(-50%); color: #525252; font-weight: 600;">8AM</div>
        <div style="position: absolute; top: 222px; transform: translateY(-50%); color: #525252; font-weight: 600;">10AM</div>
        <div style="position: absolute; top: 333px; transform: translateY(-50%); color: #525252; font-weight: 600;">12PM</div>
        <div style="position: absolute; top: 444px; transform: translateY(-50%); color: #525252; font-weight: 600;">2PM</div>
        <div style="position: absolute; top: 555px; transform: translateY(-50%); color: #525252; font-weight: 600;">4PM</div>
        <div style="position: absolute; top: 666px; transform: translateY(-50%); color: #525252; font-weight: 600;">6PM</div>
        <div style="position: absolute; top: 777px; transform: translateY(-50%); color: #525252; font-weight: 600;">8PM</div>
        <div style="position: absolute; top: 888px; transform: translateY(-50%); color: #525252; font-weight: 600;">10PM</div>
        <div style="position: absolute; top: 999px; transform: translateY(-50%); color: #525252; font-weight: 600;">12AM</div>
      </div>

      <!-- Lanes container -->
      <div style="position: absolute; left: 96px; right: 24px; top: 120px; bottom: 28px;">
        <!-- Hour lines -->
        ${Array.from({ length: 19 }, (_, i) => `
          <div style="position: absolute; left: 0; right: 0; border-top: 1px dashed #d1d5db; top: ${i * 61.5}px;"></div>
        `).join('')}

        <!-- Column dividers -->
        <div style="position: absolute; left: 0; top: 0; bottom: 0; width: 342px; border-right: 4px solid rgba(115, 115, 115, 0.7);"></div>
        <div style="position: absolute; left: 342px; top: 0; bottom: 0; width: 245px; border-right: 4px solid rgba(115, 115, 115, 0.7);"></div>

        <!-- Left column label (SCHEDULE) -->
        <div style="position: absolute; left: -28px; top: 370px; writing-mode: vertical-rl; transform: rotate(180deg); color: #d1d5db; font-weight: 800; font-size: 24px; letter-spacing: 0.1em;">
          SCHEDULE
        </div>

        <!-- LEFT COLUMN BLOCKS -->
        <!-- GYM -->
        <div style="position: absolute; left: 20px; width: 302px; top: 83px; height: 90px; border-radius: 14px; background: #F2AA2A; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          <div style="padding: 12px 20px; color: white; font-weight: 800; font-size: 30px;">GYM</div>
        </div>

        <!-- Day Prep -->
        <div style="position: absolute; left: 20px; width: 302px; top: 181px; height: 42px; border-radius: 10px; background: #2EA4F2;">
          <div style="padding: 8px 20px; color: white; font-weight: 800; font-size: 24px;">DAY PREP</div>
        </div>

        <!-- Work (with inner blue bar) -->
        <div style="position: absolute; left: 20px; width: 302px; top: 231px; height: 492px; border-radius: 14px; background: #6B35D8; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          <div style="padding: 12px 20px; color: white; font-weight: 800; font-size: 34px;">WORK</div>
          <div style="position: absolute; left: 8px; top: 48px; bottom: 12px; width: 8px; border-radius: 9999px; background: #2EA4F2;"></div>
        </div>

        <!-- Lunch chip over work -->
        <div style="position: absolute; left: 60px; top: 369px; border-radius: 9999px; background: #E7D2B6; padding: 8px 20px; font-size: 24px; font-weight: 900; color: white; border: 1px solid rgba(0, 0, 0, 0.1);">
          LUNCH
        </div>

        <!-- Wind Down -->
        <div style="position: absolute; left: 20px; width: 302px; top: 870px; height: 123px; border-radius: 10px; background: #2EA4F2;">
          <div style="padding: 12px 20px; color: white; font-weight: 800; font-size: 28px;">WIND DOWN</div>
        </div>

        <!-- MIDDLE COLUMN — ENERGY ZONES -->
        <!-- Wake Up -->
        <div style="position: absolute; left: 354px; width: 221px; top: 0px; height: 215px; border-radius: 2px; background: #9fd2fa;">
          <div style="font-weight: 800; color: rgba(255, 255, 255, 0.95); font-size: 26px; text-align: center; padding-top: 16px; filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1));">WAKE UP</div>
        </div>

        <!-- 1st Wind -->
        <div style="position: absolute; left: 354px; width: 221px; top: 215px; height: 240px; background: #6cd36c;">
          <div style="font-weight: 800; color: white; font-size: 30px; text-align: center; padding-top: 24px;">1ST WIND</div>
          <div style="position: absolute; left: 16px; bottom: 16px; display: flex; align-items: center; gap: 8px; color: white; font-weight: 900;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 19V5"></path>
              <path d="M5 12l7-7 7 7"></path>
            </svg>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="7" width="18" height="10" rx="2"></rect>
              <path d="M22 10v4"></path>
            </svg>
          </div>
        </div>

        <!-- Mid-day dip -->
        <div style="position: absolute; left: 354px; width: 221px; top: 455px; height: 246px; background: #8fc8f1;">
          <div style="font-weight: 800; color: white; font-size: 28px; text-align: center; padding-top: 24px;">MID DAY DIP</div>
          <div style="position: absolute; left: 16px; bottom: 16px; display: flex; align-items: center; gap: 8px; color: white; font-weight: 900;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 5v14"></path>
              <path d="M19 12l-7 7-7-7"></path>
            </svg>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="7" width="18" height="10" rx="2"></rect>
              <path d="M22 10v4"></path>
            </svg>
          </div>
        </div>

        <!-- 2nd Wind -->
        <div style="position: absolute; left: 354px; width: 221px; top: 701px; height: 246px; background: #5bc95b;">
          <div style="font-weight: 800; color: white; font-size: 30px; text-align: center; padding-top: 24px;">2ND WIND</div>
          <div style="position: absolute; left: 16px; bottom: 16px; display: flex; align-items: center; gap: 8px; color: white; font-weight: 900;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 19V5"></path>
              <path d="M5 12l7-7 7 7"></path>
            </svg>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="7" width="18" height="10" rx="2"></rect>
              <path d="M22 10v4"></path>
            </svg>
          </div>
        </div>

        <!-- Unwind -->
        <div style="position: absolute; left: 354px; width: 221px; top: 947px; height: 246px; background: #8fc8f1;">
          <div style="font-weight: 800; color: white; font-size: 28px; text-align: center; padding-top: 24px;">UNWIND</div>
        </div>

        <!-- RIGHT COLUMN — PROTOCOL DRAWER -->
        <div style="position: absolute; left: 587px; right: 0; top: 0; bottom: 0;">
          <!-- vertical tip -->
          <div style="position: absolute; left: 0; top: 0; bottom: 0; width: 12px; background: rgba(23,23,23,0.4);"></div>
          <div style="position: absolute; left: 4px; top: 40px; writing-mode: vertical-rl; transform: rotate(180deg); color: rgba(255, 255, 255, 0.7); font-weight: 800; font-size: 16px;">
            open the SPiR app for more details
          </div>

          <div style="position: absolute; left: 20px; right: 12px; top: 20px; bottom: 20px; border-radius: 16px; background: #737373; border: 6px solid rgba(0, 0, 0, 0.8); padding: 8px; display: flex; flex-direction: column; gap: 4px; overflow: hidden;">

            <!-- Morning Habits - WAKE UP zone -->
            <div style="color: white; font-size: 12px; font-weight: bold; text-align: center; margin-bottom: 4px;">WAKE UP</div>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; margin-bottom: 4px;">
              <!-- Hydrate -->
              <div style="display: flex; flex-direction: column; align-items: center; gap: 2px;">
                <div style="aspect-ratio: 1; border-radius: 8px; background: white; display: flex; align-items: center; justify-content: center; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); width: 100%;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                </div>
                <div style="color: white; font-size: 7px; font-weight: 500; text-align: center; line-height: 1.2;">Hydrate</div>
              </div>

              <!-- Loadout -->
              <div style="display: flex; flex-direction: column; align-items: center; gap: 2px;">
                <div style="aspect-ratio: 1; border-radius: 8px; background: white; display: flex; align-items: center; justify-content: center; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); width: 100%;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M8 6h13"/>
                    <path d="M6 12h13"/>
                    <path d="M4 18h13"/>
                  </svg>
                </div>
                <div style="color: white; font-size: 7px; font-weight: 500; text-align: center; line-height: 1.2;">Loadout</div>
              </div>

              <!-- Stretch -->
              <div style="display: flex; flex-direction: column; align-items: center; gap: 2px;">
                <div style="aspect-ratio: 1; border-radius: 8px; background: white; display: flex; align-items: center; justify-content: center; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); width: 100%;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5c-.5 0-1-.2-1.4-.6L8 18"/>
                    <path d="M4 12.5V7a2 2 0 0 1 2-2h8.5"/>
                  </svg>
                </div>
                <div style="color: white; font-size: 7px; font-weight: 500; text-align: center; line-height: 1.2;">Stretch</div>
              </div>

              <!-- Gather -->
              <div style="display: flex; flex-direction: column; align-items: center; gap: 2px;">
                <div style="aspect-ratio: 1; border-radius: 8px; background: white; display: flex; align-items: center; justify-content: center; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); width: 100%;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <div style="color: white; font-size: 7px; font-weight: 500; text-align: center; line-height: 1.2;">Gather</div>
              </div>

              <!-- Sunlight -->
              <div style="display: flex; flex-direction: column; align-items: center; gap: 2px;">
                <div style="aspect-ratio: 1; border-radius: 8px; background: white; display: flex; align-items: center; justify-content: center; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); width: 100%;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="4"/>
                    <path d="M12 2v2"/>
                    <path d="M12 20v2"/>
                    <path d="m4.93 4.93 1.41 1.41"/>
                    <path d="m17.66 17.66 1.41 1.41"/>
                    <path d="M2 12h2"/>
                    <path d="M20 12h2"/>
                    <path d="m6.34 17.66-1.41 1.41"/>
                    <path d="m19.07 4.93-1.41 1.41"/>
                  </svg>
                </div>
                <div style="color: white; font-size: 7px; font-weight: 500; text-align: center; line-height: 1.2;">Sunlight</div>
              </div>

              <!-- Walk -->
              <div style="display: flex; flex-direction: column; align-items: center; gap: 2px;">
                <div style="aspect-ratio: 1; border-radius: 8px; background: white; display: flex; align-items: center; justify-content: center; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); width: 100%;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M5.5 8.5 9 12l-3.5 3.5L2 12l3.5-3.5Z"/>
                    <path d="m12 2 3.5 3.5L12 9 8.5 5.5 12 2Z"/>
                    <path d="M18.5 8.5 22 12l-3.5 3.5L15 12l3.5-3.5Z"/>
                    <path d="m12 15 3.5 3.5L12 22l-3.5-3.5L12 15Z"/>
                  </svg>
                </div>
                <div style="color: white; font-size: 7px; font-weight: 500; text-align: center; line-height: 1.2;">Walk</div>
              </div>
            </div>

            <!-- 1ST WIND zone -->
            <div style="color: white; font-size: 12px; font-weight: bold; text-align: center; margin-bottom: 4px;">1ST WIND</div>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; margin-bottom: 4px;">
              <!-- Meal -->
              <div style="display: flex; flex-direction: column; align-items: center; gap: 2px;">
                <div style="aspect-ratio: 1; border-radius: 8px; background: white; display: flex; align-items: center; justify-content: center; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); width: 100%;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/>
                    <path d="M7 2v20"/>
                    <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>
                  </svg>
                </div>
                <div style="color: white; font-size: 7px; font-weight: 500; text-align: center; line-height: 1.2;">Meal</div>
              </div>
            </div>

            <!-- Continue with other time blocks... -->
            <!-- This is a simplified version for brevity -->

            <!-- MID DAY section -->
            <div style="color: white; font-size: 12px; font-weight: bold; text-align: center; margin-bottom: 4px;">MID DAY</div>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; margin-bottom: 4px;">
              <!-- Add icons for mid-day habits -->
            </div>

            <!-- 2ND WIND section -->
            <div style="color: white; font-size: 12px; font-weight: bold; text-align: center; margin-bottom: 4px;">2ND WIND</div>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; margin-bottom: 4px;">
              <!-- Add icons for 2nd wind habits -->
            </div>

            <!-- UNWIND section -->
            <div style="color: white; font-size: 12px; font-weight: bold; text-align: center; margin-bottom: 4px;">UNWIND</div>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px;">
              <!-- Add icons for unwind habits -->
            </div>
          </div>

          <!-- Right red vertical label -->
          <div style="position: absolute; right: -12px; top: 140px; writing-mode: vertical-rl; transform: rotate(180deg); color: #D14836; font-weight: 800; letter-spacing: 0.05em; font-size: 24px;">
            LOADOUT / PROTOCOL
          </div>
        </div>
      </div>
    </div>
  `;

  // Append to body temporarily
  document.body.appendChild(tempDiv);

  try {
    // Generate canvas from the div
    const canvas = await html2canvas(tempDiv, {
      backgroundColor: '#ffffff',
      scale: 2,
      useCORS: true,
      logging: false
    });

    // Convert to base64 image
    const imageData = canvas.toDataURL('image/png');

    // Remove temp element
    document.body.removeChild(tempDiv);

    return imageData;
  } catch (error) {
    // Clean up even if error occurs
    document.body.removeChild(tempDiv);
    throw error;
  }
};