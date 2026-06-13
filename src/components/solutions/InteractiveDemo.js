"use client";

import React, { useState, useEffect, useRef } from 'react';
import styles from './InteractiveDemo.module.css';

const directions = ['Up', 'Down', 'Left', 'Right'];
const getRandomDirection = () => directions[Math.floor(Math.random() * directions.length)];

export default function InteractiveDemo({ clinic }) {
  // 1. DENTAL CLINICS STATE
  const [dentalMember, setDentalMember] = useState('Emily Doe (Daughter)');
  const [dentalTeeth, setDentalTeeth] = useState({
    'Emily Doe (Daughter)': [
      'Healthy', 'Cavity', 'Healthy', 'Healthy', 'Cleaned', 'Healthy', 'Healthy', 'Healthy',
      'Healthy', 'Healthy', 'Healthy', 'Healthy', 'Crown Needed', 'Healthy', 'Healthy', 'Healthy'
    ],
    'John Doe (Father)': [
      'Healthy', 'Healthy', 'Healthy', 'Extracted', 'Healthy', 'Healthy', 'Healthy', 'Healthy',
      'Healthy', 'Healthy', 'Cleaned', 'Healthy', 'Healthy', 'Healthy', 'Healthy', 'Healthy'
    ]
  });
  const [selectedTooth, setSelectedTooth] = useState(null);

  const toothPrices = {
    'Healthy': 0,
    'Cavity': 150,
    'Crown Needed': 900,
    'Extracted': 300,
    'Cleaned': 80
  };

  const toothColors = {
    'Healthy': 'rgba(255, 255, 255, 0.8)',
    'Cavity': '#ef4444',
    'Crown Needed': '#eab308',
    'Extracted': 'rgba(0, 0, 0, 0.4)',
    'Cleaned': '#07a996'
  };

  // 2. DERMATOLOGY CLINICS STATE
  const [dermPatient, setDermPatient] = useState('Patient A: Laser Therapy');
  const [dermSlider, setDermSlider] = useState(50);
  const dermData = {
    'Patient A: Laser Therapy': {
      beforeImage: 'linear-gradient(135deg, #fca5a5 0%, #fecaca 100%)', // red spots
      afterImage: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)', // perfect skin
      hydration: [42, 85],
      melanin: [68, 24],
      redness: [74, 15],
      age: [43, 35]
    },
    'Patient B: Chemical Peel': {
      beforeImage: 'linear-gradient(135deg, #fed7aa 0%, #ffedd5 100%)', // pigmented
      afterImage: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)', // clean/glowing
      hydration: [35, 78],
      melanin: [82, 38],
      redness: [48, 10],
      age: [52, 45]
    }
  };

  // 3. PLASTIC SURGERY STATE
  const [surgerySlots, setSurgerySlots] = useState([
    { id: 1, time: '09:00 AM', status: 'Scheduled', patient: 'Arthur P.', procedure: 'Rhinoplasty', surgeon: 'Dr. Vance' },
    { id: 2, time: '11:00 AM', status: 'Available', patient: '', procedure: '', surgeon: '' },
    { id: 3, time: '01:00 PM', status: 'Scheduled', patient: 'Diana M.', procedure: 'Blepharoplasty', surgeon: 'Dr. Sterling' },
    { id: 4, time: '03:00 PM', status: 'Available', patient: '', procedure: '', surgeon: '' },
    { id: 5, time: '05:00 PM', status: 'Available', patient: '', procedure: '', surgeon: '' }
  ]);
  const [newProcedure, setNewProcedure] = useState('Facelift');
  const [newPatientName, setNewPatientName] = useState('');
  const [newSurgeon, setNewSurgeon] = useState('Dr. Vance');
  const [crmChecklist, setCrmChecklist] = useState({
    intake: true,
    financing: true,
    preOpClearance: false,
    orSuitePrepped: false,
    postOpScheduled: false
  });

  const toggleChecklist = (key) => {
    setCrmChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const bookSlot = (slotId) => {
    if (!newPatientName.trim()) return;
    setSurgerySlots(prev => prev.map(slot => {
      if (slot.id === slotId) {
        return {
          ...slot,
          status: 'Scheduled',
          patient: newPatientName,
          procedure: newProcedure,
          surgeon: newSurgeon
        };
      }
      return slot;
    }));
    setNewPatientName('');
  };

  // 4. ENT CLINICS STATE
  const [entEar, setEntEar] = useState('Left');
  const [entPoints, setEntPoints] = useState({
    Left: { 250: 20, 500: 25, 1000: 20, 2000: 30, 4000: 45, 8000: 50 },
    Right: { 250: 15, 500: 15, 1000: 20, 2000: 20, 4000: 25, 8000: 20 }
  });

  const toggleEntEar = (ear) => {
    setEntEar(ear);
  };

  const handleAudiogramClick = (freq, db) => {
    setEntPoints(prev => ({
      ...prev,
      [entEar]: {
        ...prev[entEar],
        [freq]: db
      }
    }));
  };

  // 5. NUTRITION CLINICS STATE
  const [nutritionProtein, setNutritionProtein] = useState(120);
  const [nutritionCarbs, setNutritionCarbs] = useState(150);
  const [nutritionFats, setNutritionFats] = useState(65);
  const [nutritionGoals, setNutritionGoals] = useState({
    hydration: true,
    calLimit: false,
    vitamins: true
  });

  const calculatedCalories = (nutritionProtein * 4) + (nutritionCarbs * 4) + (nutritionFats * 9);
  
  const getGlycemicLoad = () => {
    if (nutritionCarbs < 100) return { label: 'Low', color: '#10b981' };
    if (nutritionCarbs < 200) return { label: 'Medium', color: '#f59e0b' };
    return { label: 'High', color: '#ef4444' };
  };

  const getSuggestedMeal = () => {
    if (nutritionCarbs < 80) return 'Keto Avocado Salmon bowl with Asparagus';
    if (nutritionProtein > 140) return 'Grilled Lemon-Herb Chicken Breast with Quinoa';
    if (nutritionFats > 80) return 'Macadamia Crusted Cod with Walnut-Kale Salad';
    return 'Mediterranean Grain Bowl with Grilled Haloumi & Hummus';
  };

  // 6. PHYSIOTHERAPY CLINICS STATE
  const [physioROM, setPhysioROM] = useState(90);
  const [physioPain, setPhysioPain] = useState(3);
  const [physioHEP, setPhysioHEP] = useState({
    slides: true,
    rotations: false,
    plank: false
  });

  const getPhysioAdvice = () => {
    if (physioPain >= 7) return 'CRITICAL: Rest requested. Reduce repetitions. Avoid loaded movement.';
    if (physioPain >= 4) return 'WARNING: Mild discomfort detected. Focus on static stretching, keep ROM below 90°.';
    return 'EXCELLENT: Pain levels nominal. Target progression: increase ROM and add 2.5 lbs resistance.';
  };

  // 7. EYE CENTERS STATE
  const [eyeScore, setEyeScore] = useState(0);
  const [eyeAcuity, setEyeAcuity] = useState('20/100');
  const [eyeDirection, setEyeDirection] = useState('Right');
  const [eyeSphere, setEyeSphere] = useState(3);
  
  const rotAngles = { 'Up': 270, 'Down': 90, 'Left': 180, 'Right': 0 };

  const generateNewE = () => {
    const nextDir = getRandomDirection();
    setEyeDirection(nextDir);
  };

  const handleEyeGuess = (guess) => {
    if (guess === eyeDirection) {
      const nextScore = eyeScore + 1;
      setEyeScore(nextScore);
      // Map score to visual acuity
      if (nextScore >= 5) setEyeAcuity('20/15 (Superhuman)');
      else if (nextScore === 4) setEyeAcuity('20/20 (Normal)');
      else if (nextScore === 3) setEyeAcuity('20/30');
      else if (nextScore === 2) setEyeAcuity('20/50');
      else setEyeAcuity('20/70');
    } else {
      setEyeScore(Math.max(0, eyeScore - 1));
      setEyeAcuity('20/100');
    }
    generateNewE();
  };

  // RENDERS
  return (
    <div className={styles.simulationWrapper}>
      <div className={styles.simHeader}>
        <div className={styles.simBadge}>Interactive Live Experience</div>
        <h2 className={styles.simTitle}>Hypocrates SaaS Engine Simulator</h2>
        <p className={styles.simSubtitle}>Test-drive our core medical workflows with real-time AI logic and interactive elements.</p>
      </div>

      {/* DENTAL COMPONENT */}
      {clinic === 'dental' && (
        <div className={styles.gridContainer}>
          <div className={styles.glassPanel}>
            <h3 className={styles.panelTitle}>Interactive Patient Chart</h3>
            <div className={styles.memberSelector}>
              {['Emily Doe (Daughter)', 'John Doe (Father)'].map(member => (
                <button 
                  key={member}
                  onClick={() => { setDentalMember(member); setSelectedTooth(null); }}
                  className={`${styles.memberBtn} ${dentalMember === member ? styles.activeMember : ''}`}
                >
                  {member}
                </button>
              ))}
            </div>

            {/* Jaw Layout */}
            <div className={styles.dentalJaw}>
              <div className={styles.jawLabel}>Upper Jaw</div>
              <div className={styles.teethRow}>
                {dentalTeeth[dentalMember]?.slice(0, 8).map((condition, idx) => (
                  <div key={idx} className={styles.toothWrapper}>
                    <button 
                      onClick={() => setSelectedTooth(idx)}
                      className={`${styles.toothBtn} ${selectedTooth === idx ? styles.toothSelected : ''}`}
                      style={{ 
                        backgroundColor: toothColors[condition],
                        border: selectedTooth === idx ? '3px solid #040707' : '1px solid rgba(0,0,0,0.1)'
                      }}
                      title={`Tooth #${idx + 1}: ${condition}`}
                    >
                      🦷
                      <span className={styles.toothNum}>{idx + 1}</span>
                    </button>
                  </div>
                ))}
              </div>
              <div className={styles.teethRow}>
                {dentalTeeth[dentalMember]?.slice(8, 16).map((condition, idx) => {
                  const toothIndex = idx + 8;
                  return (
                    <div key={toothIndex} className={styles.toothWrapper}>
                      <button 
                        onClick={() => setSelectedTooth(toothIndex)}
                        className={`${styles.toothBtn} ${selectedTooth === toothIndex ? styles.toothSelected : ''}`}
                        style={{ 
                          backgroundColor: toothColors[condition],
                          border: selectedTooth === toothIndex ? '3px solid #040707' : '1px solid rgba(0,0,0,0.1)'
                        }}
                        title={`Tooth #${toothIndex + 1}: ${condition}`}
                      >
                        🦷
                        <span className={styles.toothNum}>{toothIndex + 1}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
              <div className={styles.jawLabel}>Lower Jaw</div>
            </div>

            {/* Tooth Picker Controls */}
            {selectedTooth !== null && (
              <div className={styles.toothControlPanel}>
                <h4>Modify Condition for Tooth #{selectedTooth + 1}</h4>
                <div className={styles.pickerGrid}>
                  {Object.keys(toothPrices).map(cond => (
                    <button
                      key={cond}
                      onClick={() => {
                        setDentalTeeth(prev => ({
                          ...prev,
                          [dentalMember]: prev[dentalMember].map((c, i) => i === selectedTooth ? cond : c)
                        }));
                      }}
                      className={`${styles.pickerBtn} ${dentalTeeth[dentalMember][selectedTooth] === cond ? styles.pickerActive : ''}`}
                    >
                      {cond} {cond !== 'Healthy' && `($${toothPrices[cond]})`}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Dental Billing & AI Panel */}
          <div className={styles.glassPanel}>
            <h3 className={styles.panelTitle}>SaaS Family Billing & AI Notes</h3>
            
            <div className={styles.billingCard}>
              <div className={styles.billingRow}>
                <span>Primary Insured:</span>
                <strong>John Doe (Father)</strong>
              </div>
              <div className={styles.billingRow}>
                <span>Patient Account:</span>
                <strong>{dentalMember}</strong>
              </div>
              
              <hr className={styles.divider} />
              
              <div className={styles.billBreakdown}>
                {dentalTeeth[dentalMember]?.map((cond, idx) => {
                  if (cond === 'Healthy') return null;
                  return (
                    <div key={idx} className={styles.billItem}>
                      <span>Tooth #{idx + 1} ({cond})</span>
                      <span>${toothPrices[cond]}</span>
                    </div>
                  );
                })}
              </div>

              <hr className={styles.divider} />

              {/* Math calculations */}
              {(() => {
                const total = dentalTeeth[dentalMember]?.reduce((sum, cond) => sum + toothPrices[cond], 0) || 0;
                const insCoverage = Math.round(total * 0.75); // 75% est coverage
                const copay = total - insCoverage;
                return (
                  <>
                    <div className={styles.billingRow}>
                      <span>Est. Treatment Total:</span>
                      <strong>${total}</strong>
                    </div>
                    <div className={styles.billingRow} style={{ color: 'var(--primary-accent)' }}>
                      <span>DeltaDental Est. Cover (75%):</span>
                      <strong>-${insCoverage}</strong>
                    </div>
                    <div className={`${styles.billingRow} ${styles.totalRow}`}>
                      <span>Patient Co-pay Due:</span>
                      <span>${copay}</span>
                    </div>
                  </>
                );
              })()}
            </div>

            {/* AI Notes */}
            <div className={styles.aiNotesBox}>
              <div className={styles.aiHeader}>
                <span className={styles.aiSparkle}>✨</span>
                <span>Hypocrates Operations AI Note Draft</span>
              </div>
              <p className={styles.aiContent}>
                &quot;Patient {dentalMember.split(' ')[0]} presented for oral examination. Upper and lower jaw charting updated. 
                {dentalTeeth[dentalMember]?.some(c => c === 'Cavity') && " Composite restoration scheduled for active cavities."}
                {dentalTeeth[dentalMember]?.some(c => c === 'Crown Needed') && " Scheduled tooth prep for crown placement."}
                {dentalTeeth[dentalMember]?.some(c => c === 'Cleaned') && " Completed prophylaxis cleaning, fluoride applied."}
                {dentalTeeth[dentalMember]?.every(c => c === 'Healthy') && " Dentition is fully healthy with no active interventions needed."} 
                Billing dispatched to DeltaDental under primary policy John Doe.&quot;
              </p>
            </div>
          </div>
        </div>
      )}

      {/* DERMATOLOGY COMPONENT */}
      {clinic === 'dermatology' && (
        <div className={styles.gridContainer}>
          <div className={styles.glassPanel}>
            <h3 className={styles.panelTitle}>AI Skin Analysis & Scanner</h3>
            <div className={styles.memberSelector}>
              {['Patient A: Laser Therapy', 'Patient B: Chemical Peel'].map(pat => (
                <button 
                  key={pat}
                  onClick={() => { setDermPatient(pat); }}
                  className={`${styles.memberBtn} ${dermPatient === pat ? styles.activeMember : ''}`}
                >
                  {pat}
                </button>
              ))}
            </div>

            {/* Before / After Slider Box */}
            <div className={styles.imageSliderContainer}>
              <div 
                className={styles.skinBackground} 
                style={{ background: dermData[dermPatient].beforeImage }}
              >
                {/* Left/Before Label */}
                <div className={styles.sliderLabelLeft}>Before Treatment</div>
                
                {/* Right / After overlay */}
                <div 
                  className={styles.skinAfterOverlay}
                  style={{ 
                    background: dermData[dermPatient].afterImage,
                    width: `${dermSlider}%`
                  }}
                >
                  <div className={styles.sliderLabelRight}>After Recovery</div>
                </div>

                {/* Vertical slider handler line */}
                <div 
                  className={styles.sliderBar}
                  style={{ left: `${dermSlider}%` }}
                >
                  <div className={styles.sliderHandle}>↔</div>
                </div>

                {/* Radar target scanning effect */}
                <div className={styles.radarLine}></div>
              </div>
              
              <div className={styles.sliderControl}>
                <span>Scan Progress:</span>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={dermSlider} 
                  onChange={(e) => setDermSlider(Number(e.target.value))}
                  className={styles.rangeInput}
                />
              </div>
            </div>
          </div>

          <div className={styles.glassPanel}>
            <h3 className={styles.panelTitle}>AI Bio-Metric Scanner Report</h3>
            {(() => {
              const data = dermData[dermPatient];
              const pct = dermSlider / 100;
              
              // Interpolate values
              const currentHydration = Math.round(data.hydration[0] + (data.hydration[1] - data.hydration[0]) * pct);
              const currentMelanin = Math.round(data.melanin[0] + (data.melanin[1] - data.melanin[0]) * pct);
              const currentRedness = Math.round(data.redness[0] + (data.redness[1] - data.redness[0]) * pct);
              const currentAge = Math.round(data.age[0] + (data.age[1] - data.age[0]) * pct);

              return (
                <div className={styles.dermMetrics}>
                  <div className={styles.metricBlock}>
                    <div className={styles.metricHeader}>
                      <span>Dermal Hydration Index</span>
                      <strong>{currentHydration}%</strong>
                    </div>
                    <div className={styles.metricBarOuter}>
                      <div className={styles.metricBarInner} style={{ width: `${currentHydration}%`, backgroundColor: '#07a996' }}></div>
                    </div>
                  </div>

                  <div className={styles.metricBlock}>
                    <div className={styles.metricHeader}>
                      <span>Erythema (Redness Index)</span>
                      <strong style={{ color: currentRedness > 40 ? '#ef4444' : 'inherit' }}>{currentRedness}%</strong>
                    </div>
                    <div className={styles.metricBarOuter}>
                      <div className={styles.metricBarInner} style={{ width: `${currentRedness}%`, backgroundColor: '#ef4444' }}></div>
                    </div>
                  </div>

                  <div className={styles.metricBlock}>
                    <div className={styles.metricHeader}>
                      <span>Melanin Pigmentation Density</span>
                      <strong>{currentMelanin}%</strong>
                    </div>
                    <div className={styles.metricBarOuter}>
                      <div className={styles.metricBarInner} style={{ width: `${currentMelanin}%`, backgroundColor: '#eab308' }}></div>
                    </div>
                  </div>

                  <div className={styles.metricBlock}>
                    <div className={styles.metricHeader}>
                      <span>AI Predicted Skin Age</span>
                      <strong>{currentAge} Years</strong>
                    </div>
                  </div>

                  <hr className={styles.divider} />
                  
                  <div className={styles.aiNotesBox}>
                    <div className={styles.aiHeader}>
                      <span className={styles.aiSparkle}>✨</span>
                      <span>Dermatology AI Diagnosis</span>
                    </div>
                    <p className={styles.aiContent}>
                      {pct < 0.3 && "Severe epidermal irritation detected. Redness index exceeds acceptable baseline. Intensive soothing skin barrier restoration required."}
                      {pct >= 0.3 && pct < 0.7 && "Moderate healing registered. Skin barrier showing consistent hydration cellular updates. Cell turnover rate has normalized."}
                      {pct >= 0.7 && "Excellent epidermal healing. Spot melanin pigmentation density cleared by 60%. Full vascular recovery complete."}
                    </p>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* PLASTIC SURGERY COMPONENT */}
      {clinic === 'plastic-surgery' && (
        <div className={styles.gridContainer}>
          <div className={styles.glassPanel}>
            <h3 className={styles.panelTitle}>Interactive Operating Room (OR) Scheduler</h3>
            
            <div className={styles.bookingForm}>
              <h4>Schedule New Procedure</h4>
              <div className={styles.formRow}>
                <input 
                  type="text" 
                  placeholder="Patient Name"
                  value={newPatientName}
                  onChange={(e) => setNewPatientName(e.target.value)}
                  className={styles.textInput}
                />
                <select 
                  value={newProcedure}
                  onChange={(e) => setNewProcedure(e.target.value)}
                  className={styles.selectInput}
                >
                  <option value="Rhinoplasty">Rhinoplasty</option>
                  <option value="Facelift">Facelift</option>
                  <option value="Blepharoplasty">Blepharoplasty</option>
                  <option value="Breast Augment">Breast Augmentation</option>
                </select>
                <select 
                  value={newSurgeon}
                  onChange={(e) => setNewSurgeon(e.target.value)}
                  className={styles.selectInput}
                >
                  <option value="Dr. Vance">Dr. Vance</option>
                  <option value="Dr. Sterling">Dr. Sterling</option>
                </select>
              </div>
            </div>

            <div className={styles.orScheduleGrid}>
              {surgerySlots.map(slot => (
                <div key={slot.id} className={`${styles.slotCard} ${slot.status === 'Scheduled' ? styles.slotBooked : styles.slotAvailable}`}>
                  <div className={styles.slotTime}>{slot.time}</div>
                  {slot.status === 'Scheduled' ? (
                    <div className={styles.slotDetails}>
                      <strong>{slot.patient}</strong>
                      <span>{slot.procedure} ({slot.surgeon})</span>
                    </div>
                  ) : (
                    <button 
                      onClick={() => bookSlot(slot.id)}
                      disabled={!newPatientName.trim()}
                      className={styles.slotBookBtn}
                    >
                      Book Slot
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.glassPanel}>
            <h3 className={styles.panelTitle}>VIP CRM Profile & Checklists</h3>
            
            <div className={styles.vipCRMCard}>
              <div className={styles.vipCRMHeader}>
                <div className={styles.vipAvatar}>IV</div>
                <div>
                  <h4>Isabella V.</h4>
                  <span className={styles.vipTag}>Platinum VIP Concierge</span>
                </div>
              </div>

              <hr className={styles.divider} />
              
              <div className={styles.conciergeTimeline}>
                <div className={styles.timelineStep}>
                  <div className={styles.timelineCircleActive}>✓</div>
                  <span>Consultation Completed</span>
                </div>
                <div className={styles.timelineStep}>
                  <div className={styles.timelineCircleActive}>✓</div>
                  <span>Financing Approved</span>
                </div>
                <div className={styles.timelineStep}>
                  <div className={`${styles.timelineCircleActive} ${styles.pulseDot}`}>/</div>
                  <span>OR Slotted for Tomorrow (1:00 PM)</span>
                </div>
                <div className={styles.timelineStep}>
                  <div className={styles.timelineCircle}></div>
                  <span>Post-op Care Schedule</span>
                </div>
              </div>

              <hr className={styles.divider} />

              <h4>Pre-Op Compliance Checklist</h4>
              <div className={styles.checklistList}>
                <label className={styles.checkItem}>
                  <input type="checkbox" checked={crmChecklist.intake} onChange={() => toggleChecklist('intake')} />
                  <span>Interactive Intake forms completed</span>
                </label>
                <label className={styles.checkItem}>
                  <input type="checkbox" checked={crmChecklist.financing} onChange={() => toggleChecklist('financing')} />
                  <span>VIP Surgical escrow deposited</span>
                </label>
                <label className={styles.checkItem}>
                  <input type="checkbox" checked={crmChecklist.preOpClearance} onChange={() => toggleChecklist('preOpClearance')} />
                  <span>Cardiology Pre-Op Clearance filed</span>
                </label>
                <label className={styles.checkItem}>
                  <input type="checkbox" checked={crmChecklist.orSuitePrepped} onChange={() => toggleChecklist('orSuitePrepped')} />
                  <span>OR sterile pack & implants verified</span>
                </label>
                <label className={styles.checkItem}>
                  <input type="checkbox" checked={crmChecklist.postOpScheduled} onChange={() => toggleChecklist('postOpScheduled')} />
                  <span>Post-op hyperbaric oxygen therapy scheduled</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ENT CLINICS COMPONENT */}
      {clinic === 'ent' && (
        <div className={styles.gridContainer}>
          <div className={styles.glassPanel}>
            <h3 className={styles.panelTitle}>Interactive Diagnostic Audiogram</h3>
            <div className={styles.memberSelector}>
              {['Left', 'Right'].map(ear => (
                <button 
                  key={ear}
                  onClick={() => { toggleEntEar(ear); }}
                  className={`${styles.memberBtn} ${entEar === ear ? styles.activeMember : ''}`}
                >
                  {ear} Ear Plotting
                </button>
              ))}
            </div>

            <p className={styles.instructions}>Click on any intersection (frequency vs hearing level in dB) to plot test points.</p>

            {/* Audiogram Plot Grid */}
            <div className={styles.audiogramGrid}>
              <div className={styles.yAxisLabels}>
                {[10, 20, 30, 40, 50, 60, 70, 80, 90].map(db => (
                  <div key={db} className={styles.yLabel}>{db} dB</div>
                ))}
              </div>

              <div className={styles.chartWrapper}>
                <div className={styles.freqHeaders}>
                  {[250, 500, 1000, 2000, 4000, 8000].map(freq => (
                    <div key={freq} className={styles.xLabel}>{freq} Hz</div>
                  ))}
                </div>

                <div className={styles.plotArea}>
                  {/* Audiogram line path render */}
                  <svg className={styles.audiogramSvg}>
                    {(() => {
                      const freqs = [250, 500, 1000, 2000, 4000, 8000];
                      const pointsLeft = freqs.map((f, i) => ({ x: (i * 16.66) + 8.33, y: ((entPoints.Left[f] - 10) / 80) * 100 }));
                      const pointsRight = freqs.map((f, i) => ({ x: (i * 16.66) + 8.33, y: ((entPoints.Right[f] - 10) / 80) * 100 }));

                      const leftLine = pointsLeft.reduce((acc, p, i) => acc + `${i===0?'M':'L'} ${p.x}% ${p.y}%`, '');
                      const rightLine = pointsRight.reduce((acc, p, i) => acc + `${i===0?'M':'L'} ${p.x}% ${p.y}%`, '');

                      return (
                        <>
                          <path d={leftLine} fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="3 3" />
                          <path d={rightLine} fill="none" stroke="#ef4444" strokeWidth="2" />
                          
                          {/* Left Ear Markers */}
                          {pointsLeft.map((p, idx) => (
                            <circle key={`l-${idx}`} cx={`${p.x}%`} cy={`${p.y}%`} r="6" fill="#3b82f6" />
                          ))}
                          {/* Right Ear Markers */}
                          {pointsRight.map((p, idx) => (
                            <circle key={`r-${idx}`} cx={`${p.x}%`} cy={`${p.y}%`} r="6" fill="#ef4444" />
                          ))}
                        </>
                      );
                    })()}
                  </svg>

                  {/* Clickable grids */}
                  {[250, 500, 1000, 2000, 4000, 8000].map((freq, xIdx) => (
                    <div key={freq} className={styles.freqColumn} style={{ left: `${xIdx * 16.66}%` }}>
                      {[10, 20, 30, 40, 50, 60, 70, 80, 90].map((db) => {
                        const isSetLeft = entPoints.Left[freq] === db;
                        const isSetRight = entPoints.Right[freq] === db;
                        return (
                          <div 
                            key={db} 
                            onClick={() => handleAudiogramClick(freq, db)}
                            className={`${styles.gridCell} ${isSetLeft ? styles.hasLeftPt : ''} ${isSetRight ? styles.hasRightPt : ''}`}
                          >
                            {isSetLeft && <span className={styles.xPt}>✕</span>}
                            {isSetRight && <span className={styles.oPt}>◯</span>}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className={styles.glassPanel}>
            <h3 className={styles.panelTitle}>AI Integrated Procedural Notes</h3>
            <div className={styles.audiogramReport}>
              <h4>Audiometric Diagnostics Output</h4>
              <div className={styles.reportSummaryCard}>
                <div className={styles.earSummary}>
                  <h5>Left Ear Thresholds</h5>
                  <div className={styles.summaryGrid}>
                    {Object.entries(entPoints.Left).map(([f, d]) => (
                      <div key={f}><span>{f}Hz</span>: <strong>{d}dB</strong></div>
                    ))}
                  </div>
                </div>
                <div className={styles.earSummary} style={{ borderLeft: '1px solid rgba(0,0,0,0.1)' }}>
                  <h5>Right Ear Thresholds</h5>
                  <div className={styles.summaryGrid}>
                    {Object.entries(entPoints.Right).map(([f, d]) => (
                      <div key={f}><span>{f}Hz</span>: <strong>{d}dB</strong></div>
                    ))}
                  </div>
                </div>
              </div>

              <hr className={styles.divider} />
              
              <div className={styles.aiNotesBox}>
                <div className={styles.aiHeader}>
                  <span className={styles.aiSparkle}>✨</span>
                  <span>Hypocrates Voice dictation clinical draft</span>
                </div>
                <p className={styles.aiContent}>
                  &quot;Audiometry performed today. 
                  {(() => {
                    const avgL = Object.values(entPoints.Left).reduce((s, v) => s + v, 0) / 6;
                    const avgR = Object.values(entPoints.Right).reduce((s, v) => s + v, 0) / 6;
                    
                    let report = "";
                    if (avgL > 30) report += " Left ear exhibits mild sensorineural hearing loss thresholds.";
                    else report += " Left ear demonstrates auditory hearing thresholds within normal range.";

                    if (avgR > 30) report += " Right ear exhibits sensorineural response drops at key higher frequencies.";
                    else report += " Right ear exhibits normal healthy thresholds.";

                    if (entPoints.Left[4000] > 40 || entPoints.Right[4000] > 40) {
                      report += " Noted acoustic notch at 4000Hz suggesting mild occupational or noise-induced exposure. Recommended follow-up tympanometry.";
                    }
                    return report;
                  })()}
                  &quot;
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* NUTRITION CLINICS COMPONENT */}
      {clinic === 'nutrition' && (
        <div className={styles.gridContainer}>
          <div className={styles.glassPanel}>
            <h3 className={styles.panelTitle}>Interactive Meal & Macro Builder</h3>
            
            <div className={styles.nutritionSliders}>
              <div className={styles.sliderGroup}>
                <div className={styles.sliderValRow}>
                  <span>Target Protein (g):</span>
                  <strong>{nutritionProtein} g</strong>
                </div>
                <input 
                  type="range" min="40" max="220" value={nutritionProtein}
                  onChange={(e) => setNutritionProtein(Number(e.target.value))}
                  className={styles.rangeInput}
                />
              </div>

              <div className={styles.sliderGroup}>
                <div className={styles.sliderValRow}>
                  <span>Target Carbs (g):</span>
                  <strong>{nutritionCarbs} g</strong>
                </div>
                <input 
                  type="range" min="50" max="350" value={nutritionCarbs}
                  onChange={(e) => setNutritionCarbs(Number(e.target.value))}
                  className={styles.rangeInput}
                />
              </div>

              <div className={styles.sliderGroup}>
                <div className={styles.sliderValRow}>
                  <span>Target Fats (g):</span>
                  <strong>{nutritionFats} g</strong>
                </div>
                <input 
                  type="range" min="20" max="150" value={nutritionFats}
                  onChange={(e) => setNutritionFats(Number(e.target.value))}
                  className={styles.rangeInput}
                />
              </div>
            </div>

            <div className={styles.mealResultBox}>
              <h4>AI Suggested Specialty Recipe</h4>
              <p className={styles.mealSuggestion}>{getSuggestedMeal()}</p>
            </div>
          </div>

          <div className={styles.glassPanel}>
            <h3 className={styles.panelTitle}>SaaS Client Progress Tracking</h3>
            
            <div className={styles.macroDashboard}>
              <div className={styles.calorieCircle}>
                <div className={styles.calNum}>{calculatedCalories}</div>
                <div className={styles.calLbl}>Calculated Calories</div>
              </div>

              <div className={styles.nutritionStats}>
                <div className={styles.nutStatItem}>
                  <span>Glycemic Index Forecast:</span>
                  {(() => {
                    const gl = getGlycemicLoad();
                    return <strong style={{ color: gl.color }} className={styles.badge}>{gl.label}</strong>;
                  })()}
                </div>
                <div className={styles.nutStatItem}>
                  <span>Protein Calories:</span>
                  <strong>{nutritionProtein * 4} kcal</strong>
                </div>
                <div className={styles.nutStatItem}>
                  <span>Carb Calories:</span>
                  <strong>{nutritionCarbs * 4} kcal</strong>
                </div>
                <div className={styles.nutStatItem}>
                  <span>Fat Calories:</span>
                  <strong>{nutritionFats * 9} kcal</strong>
                </div>
              </div>
            </div>

            <hr className={styles.divider} />

            <div className={styles.checklistList}>
              <h4>Dietitian Compliance Tracker</h4>
              <label className={styles.checkItem}>
                <input type="checkbox" checked={nutritionGoals.hydration} onChange={() => setNutritionGoals(p => ({ ...p, hydration: !p.hydration }))} />
                <span>Client synchronized Apple Health hydration goal (2.5L met)</span>
              </label>
              <label className={styles.checkItem}>
                <input type="checkbox" checked={nutritionGoals.calLimit} onChange={() => setNutritionGoals(p => ({ ...p, calLimit: !p.calLimit }))} />
                <span>Client completed calorie target limits verification</span>
              </label>
              <label className={styles.checkItem}>
                <input type="checkbox" checked={nutritionGoals.vitamins} onChange={() => setNutritionGoals(p => ({ ...p, vitamins: !p.vitamins }))} />
                <span>Supplements tracking checklist active</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* PHYSIOTHERAPY COMPONENT */}
      {clinic === 'physiotherapy' && (
        <div className={styles.gridContainer}>
          <div className={styles.glassPanel}>
            <h3 className={styles.panelTitle}>Interactive Joint Range of Motion (ROM)</h3>
            
            <p className={styles.instructions}>Drag the ROM dial to simulate joint angle tracking in real-time.</p>

            {/* ROM skeletal joint visualization */}
            <div className={styles.jointCanvas}>
              <svg width="200" height="200" className={styles.jointSvg}>
                {/* Anchor dot */}
                <circle cx="100" cy="100" r="10" fill="#040707" />
                
                {/* Static Bone (Femur/Upper Arm) */}
                <line x1="100" y1="100" x2="100" y2="20" stroke="#07a996" strokeWidth="8" strokeLinecap="round" />
                
                {/* Rotating Bone (Tibia/Forearm) */}
                {(() => {
                  const rad = (physioROM - 90) * (Math.PI / 180);
                  const x2 = 100 + 80 * Math.cos(rad);
                  const y2 = 100 + 80 * Math.sin(rad);
                  return (
                    <line x1="100" y1="100" x2={x2} y2={y2} stroke="#f97316" strokeWidth="8" strokeLinecap="round" />
                  );
                })()}

                {/* Arc display */}
                <path 
                  d={`M 100 60 A 40 40 0 ${physioROM > 180 ? 1 : 0} 1 ${100 + 40 * Math.cos((physioROM - 90) * (Math.PI / 180))} ${100 + 40 * Math.sin((physioROM - 90) * (Math.PI / 180))}`} 
                  fill="none" 
                  stroke="#ef4444" 
                  strokeWidth="2" 
                />
              </svg>

              <div className={styles.romReadout}>
                <span>Joint Flexion:</span>
                <strong>{physioROM}°</strong>
              </div>
            </div>

            <input 
              type="range" min="0" max="180" value={physioROM}
              onChange={(e) => setPhysioROM(Number(e.target.value))}
              className={styles.rangeInput}
            />
          </div>

          <div className={styles.glassPanel}>
            <h3 className={styles.panelTitle}>Rehab Exercise Compliance Engine</h3>
            
            <div className={styles.painSliderBox}>
              <div className={styles.sliderValRow}>
                <span>Patient Self-Reported Pain Scale:</span>
                <strong style={{ color: physioPain >= 7 ? '#ef4444' : '#07a996' }}>{physioPain} / 10</strong>
              </div>
              <input 
                type="range" min="0" max="10" value={physioPain}
                onChange={(e) => setPhysioPain(Number(e.target.value))}
                className={styles.rangeInput}
              />
            </div>

            <div className={styles.aiAdviceCard}>
              <div className={styles.aiHeader}>
                <span className={styles.aiSparkle}>✨</span>
                <span>Hypocrates Clinical AI recommendation</span>
              </div>
              <p className={styles.aiContent}>{getPhysioAdvice()}</p>
            </div>

            <hr className={styles.divider} />

            <h4>Home Exercise Program (HEP) Tracking</h4>
            <div className={styles.checklistList}>
              <label className={styles.checkItem}>
                <input type="checkbox" checked={physioHEP.slides} onChange={() => setPhysioHEP(p => ({ ...p, slides: !p.slides }))} />
                <span>Wall Slides (3 Sets x 10 Reps)</span>
              </label>
              <label className={styles.checkItem}>
                <input type="checkbox" checked={physioHEP.rotations} onChange={() => setPhysioHEP(p => ({ ...p, rotations: !p.rotations }))} />
                <span>Internal Rotations (3 Sets x 12 Reps)</span>
              </label>
              <label className={styles.checkItem}>
                <input type="checkbox" checked={physioHEP.plank} onChange={() => setPhysioHEP(p => ({ ...p, plank: !p.plank }))} />
                <span>Side Plank Holds (2 Sets x 30 sec)</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* EYE CENTERS COMPONENT */}
      {clinic === 'eye-center' && (
        <div className={styles.gridContainer}>
          <div className={styles.glassPanel}>
            <h3 className={styles.panelTitle}>Interactive Optometry Acuity Test</h3>
            <p className={styles.instructions}>Look at the direction of the letter &quot;E&quot; and click the corresponding directional button below.</p>

            <div className={styles.visionTestStage}>
              {/* Tumbling E Letter */}
              <div 
                className={styles.tumblingE}
                style={{ 
                  transform: `rotate(${rotAngles[eyeDirection]}deg)`,
                  fontSize: `${140 - (eyeScore * 24)}px`,
                  lineHeight: 1
                }}
              >
                E
              </div>
            </div>

            <div className={styles.eyeAcuityReadout}>
              <span>Visual Acuity Score:</span>
              <strong>{eyeAcuity}</strong>
            </div>

            <div className={styles.controlPad}>
              {['Left', 'Up', 'Down', 'Right'].map(dir => (
                <button 
                  key={dir}
                  onClick={() => handleEyeGuess(dir)}
                  className={styles.directionBtn}
                >
                  {dir === 'Up' && '▲'}
                  {dir === 'Left' && '◀'}
                  {dir === 'Down' && '▼'}
                  {dir === 'Right' && '▶'}
                  <span className={styles.btnLabel}>{dir}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={styles.glassPanel}>
            <h3 className={styles.panelTitle}>Autorefractor & Prescription Dial</h3>
            
            <p className={styles.instructions}>Adjust the lens refraction sphere slider to clear the blurry vision chart below.</p>

            <div className={styles.refractionDialBox}>
              <div className={styles.sliderValRow}>
                <span>Sphere Lens Power:</span>
                <strong>{eyeSphere > 0 ? `+${(eyeSphere * 0.25).toFixed(2)}` : `${(eyeSphere * 0.25).toFixed(2)}`} Diopters</strong>
              </div>
              <input 
                type="range" min="-8" max="12" value={eyeSphere}
                onChange={(e) => setEyeSphere(Number(e.target.value))}
                className={styles.rangeInput}
              />
            </div>

            {/* Blurry vision chart */}
            <div className={styles.visionChartCard}>
              <div 
                className={styles.chartTextContainer}
                style={{ 
                  // Blur decreases as eyeSphere approaches target value of 8
                  filter: `blur(${Math.abs(8 - eyeSphere) * 1.5}px)` 
                }}
              >
                <div className={styles.chartLine1}>P E C F D</div>
                <div className={styles.chartLine2}>E D F C Z P</div>
                <div className={styles.chartLine3}>F E L O P Z D</div>
              </div>
              {eyeSphere === 8 ? (
                <div className={styles.perfectRefractionAlert}>
                  ✓ Lens perfectly refracted! Vision restored to 20/20.
                </div>
              ) : (
                <div className={styles.refractionAlert}>
                  Adjust dial to refract lens.
                </div>
              )}
            </div>

            <div className={styles.aiNotesBox} style={{ marginTop: '1.5rem' }}>
              <div className={styles.aiHeader}>
                <span className={styles.aiSparkle}>✨</span>
                <span>Hypocrates Automated Refraction Record</span>
              </div>
              <p className={styles.aiContent}>
                &quot;Subject visual acuity check registered. 
                Tumbling E feedback matched at {eyeAcuity}. 
                Refraction baseline sphere set to {((eyeSphere * 0.25)).toFixed(2)}D. 
                Prescription autosaved to EHR optic logs.&quot;
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
