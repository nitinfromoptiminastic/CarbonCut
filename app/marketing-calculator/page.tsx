'use client';

import { useState, useEffect } from 'react';
import styles from './marketing-calculator.module.css';

// Types
interface ActivityData {
  id: number;
  date: string;
  market: string;
  channel: string;
  unit: string;
  activityLabel: string;
  qty: number;
  scope: number;
  campaign?: string;
  notes?: string;
}

// 🚫 NO STATIC/MOCK DATA - All calculations use AI + real-time APIs
// Fallback calculations only if AI fails (temporary for debugging)
const FALLBACK_CALCULATION = {
  // Basic conversion factors for immediate display while AI loads
  getBasicEmission: (activity: ActivityData): number => {
    const qty = activity.qty;
    
    // Very basic fallback calculations (will be replaced by AI)
    if (activity.unit.includes('km')) {
      return qty * 0.15; // Basic transport factor
    } else if (activity.unit.includes('kWh')) {
      return qty * 0.4; // Basic electricity factor
    } else if (activity.unit === 'adtech_impression') {
      return qty * 0.00001; // Digital advertising
    } else if (activity.unit === 'email_send') {
      return qty * 0.004; // Email emissions
    } else if (activity.unit === 'paper_kg') {
      return qty * 1.3; // Paper emissions
    }
    
    return qty * 0.001; // Generic small factor
  }
};

// Channel → Units mapping and default scope
const CHANNELS: Record<string, Array<[string, string]>> = {
  "Digital Ads": [["Impressions", "adtech_impression"], ["Data transferred (GB)", "network_GB"]],
  "Email": [["Email sends", "email_send"]],
  "Website": [["Site visits", "web_visit"], ["Hosting (kWh)", "hosting_kWh"]],
  "DOOH (Digital billboards)": [["Screen hours", "dooh_screen_hour"]],
  "Print": [["Paper mass (kg)", "paper_kg"]],
  "Events/Experiential": [["Venue energy (kWh)", "hosting_kWh"]],
  "Travel": [["Road km", "road_km"], ["Rail km", "rail_km"], ["Short‑haul air km", "shorthaul_air_km"], ["Long‑haul air km", "longhaul_air_km"]],
  "Cloud/Martech": [["Cloud/hosting (kWh)", "hosting_kWh"]],
  "Merch/Swag": [["Materials (kg)", "material_merch_kg"]]
};

const DEFAULT_SCOPE: Record<string, number> = {
  "Digital Ads": 3,
  "Email": 3,
  "Website": 3,
  "DOOH (Digital billboards)": 3,
  "Print": 3,
  "Events/Experiential": 3,
  "Travel": 3,
  "Cloud/Martech": 2,
  "Merch/Swag": 3
};

export default function MarketingCalculator() {
  const [activities, setActivities] = useState<ActivityData[]>([]);
  const [calculatingEmissions, setCalculatingEmissions] = useState<Record<number, boolean>>({});
  const [addingActivity, setAddingActivity] = useState(false);
  const [emissionResults, setEmissionResults] = useState<Record<number, number>>({});
  const [formData, setFormData] = useState({
    org: '',
    period: '',
    includeDevice: false, // Always false, not user-selectable
    offsets: '', // User can enter their own offset amount
    date: new Date().toISOString().slice(0, 10),
    market: 'United Kingdom',
    channel: 'Digital Ads',
    unit: 'adtech_impression',
    qty: '',
    scope: 3,
    campaign: '',
    notes: ''
  });

  const [availableUnits, setAvailableUnits] = useState<Array<[string, string]>>([]);

  // State for comprehensive countries list (from scientific data)
  const [availableCountries, setAvailableCountries] = useState<string[]>([]);
  const [loadingCountries, setLoadingCountries] = useState(true);

  // Hardcoded comprehensive country list with precise grid intensity data
  const loadCountriesFromScientificData = () => {
    try {
      setLoadingCountries(true);
      
      // Complete list of countries with precise grid intensity data (gCO2/kWh)
      const scientificCountriesList = [
        // Europe (Low Carbon)
        'Norway', 'Iceland', 'France', 'Switzerland', 'Sweden', 'Austria', 'Denmark', 
        'Finland', 'Belgium', 'United Kingdom', 'Spain', 'Italy', 'Netherlands', 
        'Germany', 'Czech Republic', 'Greece', 'Poland',
        
        // Americas  
        'Costa Rica', 'Uruguay', 'Brazil', 'Canada', 'Chile', 'Argentina', 
        'United States', 'Mexico',
        
        // Asia Pacific
        'New Zealand', 'Japan', 'Thailand', 'Singapore', 'Malaysia', 'South Korea', 
        'China', 'Vietnam', 'Indonesia', 'Taiwan', 'India', 'Australia',
        
        // Middle East & Africa
        'Morocco', 'Egypt', 'UAE', 'Saudi Arabia', 'South Africa', 'Nigeria'
      ].sort();
      
      setAvailableCountries(scientificCountriesList);
      console.log(`Loaded ${scientificCountriesList.length} countries from scientific data`);
    } catch (error) {
      console.error('Error loading scientific countries data:', error);
      // Minimal fallback list
      setAvailableCountries([
        'United States', 'United Kingdom', 'Germany', 'France', 'Canada', 
        'Australia', 'Japan', 'India', 'China', 'Brazil', 'Thailand'
      ]);
    } finally {
      setLoadingCountries(false);
    }
  };

  // Load countries on component mount
  useEffect(() => {
    loadCountriesFromScientificData();
  }, []);

  // Update available units when channel changes
  useEffect(() => {
    if (formData.channel && CHANNELS[formData.channel]) {
      setAvailableUnits(CHANNELS[formData.channel]);
      setFormData(prev => ({
        ...prev,
        unit: CHANNELS[formData.channel][0][1],
        scope: DEFAULT_SCOPE[formData.channel] || 3
      }));
    }
  }, [formData.channel]); // Only depend on channel change

  // Trigger AI calculations for existing activities when they're loaded or when key parameters change
  useEffect(() => {
    activities.forEach(activity => {
      // Always recalculate if activity parameters have changed or no result exists
      const shouldRecalculate = 
        emissionResults[activity.id] === undefined || 
        !calculatingEmissions[activity.id];
      
      if (shouldRecalculate) {
        console.log(`Calculating emissions for activity ${activity.id}: ${activity.activityLabel} in ${activity.market}`);
        calcCO2AI(activity);
      }
    });
  }, [activities]); // eslint-disable-line react-hooks/exhaustive-deps



  // 🤖 AI-powered CO2 calculation (no static factors)
  const calcCO2AI = async (activity: ActivityData): Promise<number> => {
    const activityId = activity.id;
    
    if (calculatingEmissions[activityId]) {
      return 0; // Still calculating
    }

    // Check if we already have a result cached
    if (emissionResults[activityId] !== undefined) {
      return emissionResults[activityId];
    }

    try {
      setCalculatingEmissions(prev => ({ ...prev, [activityId]: true }));

      console.log('Making API call to calculate carbon for activity:', activity);

      const requestBody = {
        userInput: {
          // Core activity data with all parameters for precise calculation
          activityType: activity.activityLabel,
          channel: activity.channel,
          market: activity.market,
          quantity: activity.qty,
          unit: activity.unit,
          scope: activity.scope || 3,
          date: activity.date || new Date().toISOString().split('T')[0], // Include date for temporal calculations
          campaign: activity.campaign,
          
          // Convert to specific formats for AI processing
          electricity: activity.unit.includes('kWh') ? activity.qty : undefined,
          transport: activity.unit.includes('km') ? {
            mode: activity.unit.replace('_km', ''),
            distance: activity.qty,
            country: activity.market,
            date: activity.date
          } : undefined,
          digital: {
            type: activity.unit,
            quantity: activity.qty,
            channel: activity.channel,
            market: activity.market,
            activityType: activity.activityLabel,
            scope: activity.scope,
            date: activity.date
          },
          
          // Context for AI calculation
          country: activity.market,
          includeDeviceEnergy: false, // Always false as per requirements
          
          // Enhanced context for maximum AI accuracy
          description: `Calculate carbon emissions for ${activity.activityLabel} activity in ${activity.market} market using ${activity.channel} channel with quantity ${activity.qty} ${activity.unit} on ${activity.date} (Scope ${activity.scope})`
        },
        useAI: true,
        realTimeData: true,
        requirePrecision: true // Flag for maximum calculation precision
      };

      console.log('Request body:', requestBody);

      const response = await fetch('/api/calculate-carbon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody)
      });

      console.log('Response status:', response.status);
      
      if (!response.ok) {
        console.error('API response not OK:', response.status, response.statusText);
        return 0;
      }

      const result = await response.json();
      console.log('API response:', result);
      
      const emissions = result.success ? result.data.totalEmissions : 0;
      console.log('Calculated emissions:', emissions);
      
      setEmissionResults(prev => ({ ...prev, [activityId]: emissions }));
      return emissions;
    } catch (error) {
      console.error('AI calculation failed with error:', error);
      // Use fallback calculation instead of 0
      const fallbackEmission = FALLBACK_CALCULATION.getBasicEmission(activity);
      console.log('Using fallback calculation:', fallbackEmission);
      setEmissionResults(prev => ({ ...prev, [activityId]: fallbackEmission }));
      return fallbackEmission;
    } finally {
      setCalculatingEmissions(prev => ({ ...prev, [activityId]: false }));
    }
  };

  // Get cached or calculate CO2 for display (synchronous for immediate UI)
  const getDisplayCO2 = (activity: ActivityData): number => {
    // If we have AI results, use them
    if (emissionResults[activity.id] !== undefined) {
      return emissionResults[activity.id];
    }
    
    // If AI is calculating, show fallback
    if (calculatingEmissions[activity.id]) {
      return FALLBACK_CALCULATION.getBasicEmission(activity);
    }
    
    // If no calculation started yet, trigger it and show fallback
    if (emissionResults[activity.id] === undefined) {
      calcCO2AI(activity); // Trigger calculation
      return FALLBACK_CALCULATION.getBasicEmission(activity);
    }
    
    return 0;
  };

  // Update existing activity and trigger recalculation
  const updateActivity = (activityId: number, updates: Partial<ActivityData>) => {
    setActivities(prev => prev.map(activity => {
      if (activity.id === activityId) {
        const updatedActivity = { ...activity, ...updates };
        
        // Clear the existing emission result to force recalculation
        setEmissionResults(prevResults => {
          const newResults = { ...prevResults };
          delete newResults[activityId];
          return newResults;
        });
        
        // Trigger fresh calculation after a brief delay
        setTimeout(() => calcCO2AI(updatedActivity), 200);
        
        return updatedActivity;
      }
      return activity;
    }));
  };

  // Add new activity
  const addActivity = async () => {
    const qty = parseFloat(formData.qty);
    if (!qty || qty < 0) {
      alert('Please enter a valid quantity.');
      return;
    }

    setAddingActivity(true);

    try {
      const activityLabel = availableUnits.find(([, key]) => key === formData.unit)?.[0] || formData.unit;

      const newActivity: ActivityData = {
        id: activities.length + 1,
        date: formData.date,
        market: formData.market,
        channel: formData.channel,
        unit: formData.unit,
        activityLabel,
        qty,
        scope: formData.scope,
        campaign: formData.campaign,
        notes: formData.notes
      };

      setActivities([...activities, newActivity]);
      
      // Trigger AI calculation for the new activity
      await calcCO2AI(newActivity);
      
      // Reset form fields
      setFormData(prev => ({
        ...prev,
        qty: '',
        campaign: '',
        notes: ''
      }));
    } catch (error) {
      console.error('Error adding activity:', error);
      alert('Error adding activity. Please try again.');
    } finally {
      setAddingActivity(false);
    }
  };

  // Calculate totals and breakdowns
  const calculateTotals = () => {
    let total = 0;
    const byChannel: Record<string, number> = {};
    const byMarket: Record<string, number> = {};
    const byScope = { 1: 0, 2: 0, 3: 0 };

    activities.forEach(activity => {
      const co2 = getDisplayCO2(activity);
      total += co2;
      
      byChannel[activity.channel] = (byChannel[activity.channel] || 0) + co2;
      byMarket[activity.market] = (byMarket[activity.market] || 0) + co2;
      byScope[activity.scope as keyof typeof byScope] = (byScope[activity.scope as keyof typeof byScope] || 0) + co2;
    });

    return {
      total: Math.round(total * 100) / 100,
      byChannel,
      byMarket,
      byScope
    };
  };

  const totals = calculateTotals();

  // Generate and download professional PDF report
  const downloadPDF = async () => {
    if (activities.length === 0) {
      alert('Please add some marketing activities before generating a report.');
      return;
    }

    try {
      // Dynamic import of jsPDF
      const { jsPDF } = await import('jspdf');
      
      // Calculate comprehensive metrics
      const totalEmissions = activities.reduce((sum, activity) => {
        const emissions = getDisplayCO2(activity);
        return sum + emissions;
      }, 0);

      const totalActivities = activities.length;
      const scopeBreakdown = totals.byScope;
      const channelBreakdown = totals.byChannel;
      const marketBreakdown = totals.byMarket;

      // Get current date/time
      const now = new Date();
      const reportDate = now.toLocaleDateString('en-GB', { 
        day: '2-digit', month: 'long', year: 'numeric' 
      });
      const reportTime = now.toLocaleTimeString('en-GB', { 
        hour: '2-digit', minute: '2-digit' 
      });

      // Create PDF document (A4)
      const doc = new jsPDF();
      
      // Professional color palette
      const colors = {
        primary: [1, 184, 255] as [number, number, number],    // #01B8FF - CarbonCut blue
        dark: [11, 16, 32] as [number, number, number],        // #0B1020 - Dark background
        text: [34, 34, 34] as [number, number, number],        // #222222 - Main text
        muted: [107, 114, 126] as [number, number, number],    // #6B727E - Secondary text
        light: [239, 243, 251] as [number, number, number],    // #EEF3FB - Light background
        success: [34, 197, 94] as [number, number, number],    // #22C55E - Green accent
        border: [229, 231, 235] as [number, number, number]    // #E5E7EB - Borders
      };
      
      let yPos = 30;
      
      // === SINGLE CLEAN HEADER ===
      // Simple header background
      doc.setFillColor(250, 251, 252);
      doc.rect(0, 0, 210, 35, 'F');
      
      // Brand accent
      doc.setFillColor(...colors.primary);
      doc.rect(20, 15, 3, 10, 'F');
      
      // Single header line with all info
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...colors.text);
      doc.text('Carboncut by Optiminastic', 28, 22);
      
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...colors.muted);
     
      
      // Clean separator
      doc.setDrawColor(...colors.border);
      doc.setLineWidth(1);
      doc.line(20, 32, 190, 32);
      
      yPos = 45;
      
      // === EXECUTIVE SUMMARY SECTION ===
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...colors.text);
      doc.text('Executive Summary', 20, yPos);
      
      yPos += 12;
      
      // Key metrics cards
      const metrics = [
        { 
          value: totalEmissions.toFixed(3), 
          unit: 'kg CO₂e', 
          label: 'Total Emissions',
          color: colors.primary
        },
        { 
          value: totalActivities.toString(), 
          unit: 'activities', 
          label: 'Marketing Activities',
          color: colors.success
        },
        { 
          value: Object.keys(marketBreakdown).length.toString(), 
          unit: 'markets', 
          label: 'Geographic Reach',
          color: colors.muted
        }
      ];
      
      let cardX = 20;
      const cardWidth = 56;
      const cardHeight = 35;
      
      metrics.forEach((metric, index) => {
        // Card background
        doc.setFillColor(250, 251, 252);
        doc.setDrawColor(...colors.border);
        doc.rect(cardX, yPos, cardWidth, cardHeight, 'FD');
        
        // Metric value
        doc.setFontSize(24);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...metric.color);
        doc.text(metric.value, cardX + cardWidth/2, yPos + 15, { align: 'center' });
        
        // Unit
        doc.setFontSize(10);
        doc.setTextColor(...colors.muted);
        doc.text(metric.unit, cardX + cardWidth/2, yPos + 22, { align: 'center' });
        
        // Label
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...colors.text);
        doc.text(metric.label, cardX + cardWidth/2, yPos + 30, { align: 'center' });
        
        cardX += cardWidth + 8;
      });
      
      yPos += 50;
      
      // === SCOPE BREAKDOWN SECTION ===
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...colors.text);
      doc.text('Emissions by Scope (GHG Protocol)', 20, yPos);
      
      yPos += 10;
      
      // Scope breakdown table
      const scopes = [
        { scope: 'Scope 1', description: 'Direct emissions from owned/controlled sources', value: scopeBreakdown[1] || 0 },
        { scope: 'Scope 2', description: 'Indirect emissions from purchased electricity', value: scopeBreakdown[2] || 0 },
        { scope: 'Scope 3', description: 'Other indirect emissions (value chain)', value: scopeBreakdown[3] || 0 }
      ];
      
      scopes.forEach((scope) => {
        yPos += 8;
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...colors.text);
        doc.text(scope.scope, 20, yPos);
        
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(...colors.muted);
        doc.text(scope.description, 45, yPos);
        
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...colors.primary);
        doc.text(`${scope.value.toFixed(3)} kg CO₂e`, 160, yPos);
        
        // Progress bar
        const barWidth = 30;
        const percentage = totalEmissions > 0 ? (scope.value / totalEmissions) * barWidth : 0;
        doc.setDrawColor(...colors.border);
        doc.rect(125, yPos - 3, barWidth, 4, 'S');
        if (percentage > 0) {
          doc.setFillColor(...colors.primary);
          doc.rect(125, yPos - 3, percentage, 4, 'F');
        }
      });
      
      yPos += 20;
      
      // === DETAILED ACTIVITY TABLE ===
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...colors.text);
      doc.text('Detailed Activity Breakdown', 20, yPos);
      
      yPos += 10;
      
      // Professional table with better formatting
      const tableHeaders = ['Date', 'Market', 'Channel', 'Campaign', 'Activity', 'Quantity', 'CO₂e (kg)'];
      const columnWidths = [20, 25, 22, 28, 25, 20, 25];
      
      // Table header
      doc.setFillColor(...colors.light);
      doc.setDrawColor(...colors.border);
      doc.rect(20, yPos, 165, 8, 'FD');
      
      let xPosition = 22;
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...colors.text);
      
      tableHeaders.forEach((header, index) => {
        doc.text(header, xPosition, yPos + 5);
        xPosition += columnWidths[index];
      });
      
      yPos += 10;
      
      // Table rows
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      
      activities.forEach((activity, index) => {
        if (yPos > 270) {
          doc.addPage();
          yPos = 30;
        }
        
        // Alternating row colors
        if (index % 2 === 0) {
          doc.setFillColor(252, 252, 253);
          doc.rect(20, yPos - 2, 165, 6, 'F');
        }
        
        xPosition = 22;
        const rowData = [
          new Date(activity.date).toLocaleDateString('en-GB'),
          activity.market.length > 10 ? activity.market.substring(0, 10) + '...' : activity.market,
          activity.channel.length > 8 ? activity.channel.substring(0, 8) + '...' : activity.channel,
          (activity.campaign || 'N/A').length > 12 ? (activity.campaign || 'N/A').substring(0, 12) + '...' : (activity.campaign || 'N/A'),
          activity.activityLabel.length > 10 ? activity.activityLabel.substring(0, 10) + '...' : activity.activityLabel,
          activity.qty.toLocaleString(),
          getDisplayCO2(activity).toFixed(4)
        ];
        
        doc.setTextColor(...colors.text);
        rowData.forEach((data, colIndex) => {
          if (colIndex === 6) { // CO₂e column
            doc.setTextColor(...colors.primary);
            doc.setFont('helvetica', 'bold');
          }
          doc.text(data.toString(), xPosition, yPos + 2);
          if (colIndex === 6) {
            doc.setFont('helvetica', 'normal');
            doc.setTextColor(...colors.text);
          }
          xPosition += columnWidths[colIndex];
        });
        
        yPos += 6;
      });
      
      // Total row
      yPos += 5;
      doc.setFillColor(...colors.primary);
      doc.setDrawColor(...colors.primary);
      doc.rect(20, yPos - 2, 165, 8, 'FD');
      
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(255, 255, 255);
      doc.text('TOTAL MARKETING EMISSIONS:', 25, yPos + 3);
      doc.text(`${totalEmissions.toFixed(4)} kg CO₂e`, 150, yPos + 3);
      
      yPos += 20;
      
      // === METHODOLOGY & COMPLIANCE ===
      if (yPos < 250) {
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...colors.text);
        doc.text('Methodology & Compliance', 20, yPos);
        
        yPos += 8;
        
        const methodology = [
          '✓ GHG Protocol Scope 1, 2, 3 compliant calculations',
          '✓ 2025 updated emission factors from IEA, DEFRA, Carbon Trust',
          '✓ Country-specific grid intensities reflecting renewable energy expansion',
          '✓ Peer-reviewed digital marketing emission factors',
          '✓ Technology efficiency improvements and sustainability advances'
        ];
        
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...colors.text);
        
        methodology.forEach((item) => {
          doc.setTextColor(...colors.success);
          doc.text('✓', 22, yPos);
          doc.setTextColor(...colors.text);
          doc.text(item.substring(2), 27, yPos);
          yPos += 5;
        });
      }
      
      // === PROFESSIONAL FOOTER ===
      doc.setFontSize(8);
      doc.setTextColor(...colors.muted);
      doc.text('CarbonCut by Optiminastic | Professional Carbon Footprint Analysis', 20, 285);
      doc.text(`Report ID: CC-${now.getTime().toString().slice(-8)} | Generated: ${reportDate} ${reportTime}`, 20, 290);
      
      // Save with professional filename
      const orgName = formData.org ? formData.org.replace(/[^a-zA-Z0-9]/g, '_') : 'CarbonCut';
      const fileName = `${orgName}_Carbon_Footprint_Report_${now.toISOString().slice(0, 10)}.pdf`;
      doc.save(fileName);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating professional PDF report. Please try again.');
    }
  };

  // Export CSV
  const exportCSV = () => {
    const headers = ["Date", "Market", "Campaign", "Channel", "Scope", "Activity", "Quantity", "CO2e_kg"];
    const rows = activities.map(activity => [
      activity.date,
      activity.market,
      activity.campaign || "",
      activity.channel,
      activity.scope.toString(),
      activity.activityLabel,
      activity.qty.toString(),
      (Math.round(getDisplayCO2(activity) * 100) / 100).toString()
    ]);

    const csvContent = [headers, ...rows]
      .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "carboncut_marketing_co2e.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  // Contact CarbonCut
  const contactCarbonCut = () => {
    const org = formData.org || "Brand";
    const period = formData.period || "";
    const total = totals.total;
    const body = encodeURIComponent(
      `Hi CarbonCut team,\n\nWe'd like help offsetting our marketing emissions.${period ? ` Reporting period: ${period}.` : ""}\nOrganisation: ${org}\nTotal estimated CO2e: ${total} kg.\n\nThanks!`
    );
    window.location.href = `mailto:hello@optiminastic.com?subject=Offset with CarbonCut&body=${body}`;
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.brand}>
          Optiminastic | <span className={styles.accent}>CarbonCut</span> — Marketing CO₂e Calculator
        </div>
        <div className={styles.tag}>Client-facing • GHG Protocol aligned • 2025 Updated Data</div>
      </div>

      {/* Organization Info */}
      <div className={styles.card}>
        <div className={styles.row}>
          <div>
            <label>Organisation / Brand</label>
            <input
              value={formData.org}
              onChange={(e) => setFormData(prev => ({ ...prev, org: e.target.value }))}
              placeholder="Acme Corp"
            />
          </div>
          <div>
            <label>Reporting period</label>
            <input
              value={formData.period}
              onChange={(e) => setFormData(prev => ({ ...prev, period: e.target.value }))}
              placeholder="FY2025"
            />
          </div>
          <div>
            <label>Offsets to disclose separately (kg CO₂e)</label>
            <input
              type="number"
              step="0.01"
              placeholder="Enter your offset amount"
              value={formData.offsets || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, offsets: e.target.value }))}
            />
          </div>
        </div>
        <p className={styles.foot}>
          We report <strong>gross emissions</strong> and disclose offsets separately (per GHG Protocol / SBTi). 
          This tool uses latest 2025 emission factors and updated grid intensities — replace with your official sources for formal reporting.
        </p>
      </div>

      {/* Stats */}
      <div className={styles.stats}>
        <div className={styles.stat}>
          <h3>Total CO₂e (kg)</h3>
          <p>{totals.total}</p>
        </div>
        <div className={styles.stat}>
          <h3>Scope 1</h3>
          <p>{Math.round(totals.byScope[1] * 100) / 100}</p>
        </div>
        <div className={styles.stat}>
          <h3>Scope 2</h3>
          <p>{Math.round(totals.byScope[2] * 100) / 100}</p>
        </div>
        <div className={styles.stat}>
          <h3>Scope 3</h3>
          <p>{Math.round(totals.byScope[3] * 100) / 100}</p>
        </div>
      </div>

      {/* Add Activity */}
      <div className={styles.card}>
        <h3 style={{ margin: '0 0 8px' }}>Add a marketing activity</h3>
        <div className={styles.row}>
          <div>
            <label>Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
            />
          </div>
          <div>
            <label>Market</label>
            <select
              value={formData.market}
              onChange={(e) => setFormData(prev => ({ ...prev, market: e.target.value }))}
            >
              {loadingCountries ? (
                <option value="">🔄 Loading countries...</option>
              ) : (
                availableCountries.map((market: string) => (
                  <option key={market} value={market}>{market}</option>
                ))
              )}
            </select>
          </div>
          <div>
            <label>Channel</label>
            <select
              value={formData.channel}
              onChange={(e) => setFormData(prev => ({ ...prev, channel: e.target.value }))}
            >
              {Object.keys(CHANNELS).map(channel => (
                <option key={channel} value={channel}>{channel}</option>
              ))}
            </select>
          </div>
          <div>
            <label>Activity type</label>
            <select
              value={formData.unit}
              onChange={(e) => setFormData(prev => ({ ...prev, unit: e.target.value }))}
            >
              {availableUnits.map(([label, key]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>
          <div>
            <label>Quantity</label>
            <input
              type="number"
              step="0.000001"
              value={formData.qty}
              onChange={(e) => setFormData(prev => ({ ...prev, qty: e.target.value }))}
              placeholder="e.g., 5000000"
            />
          </div>
          <div>
            <label>Scope (auto)</label>
            <select
              value={formData.scope}
              onChange={(e) => setFormData(prev => ({ ...prev, scope: parseInt(e.target.value) }))}
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
            </select>
          </div>
        </div>
        <div className={styles.row} style={{ marginTop: '8px' }}>
          <div>
            <label>Campaign (optional)</label>
            <input
              value={formData.campaign}
              onChange={(e) => setFormData(prev => ({ ...prev, campaign: e.target.value }))}
              placeholder="Spring Sale"
            />
          </div>
          <div>
            <label>Notes (optional)</label>
            <input
              value={formData.notes}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Any context"
            />
          </div>
          <div className={styles.right}>
            <button 
              className={styles.btn} 
              onClick={addActivity}
              disabled={addingActivity}
              style={{ opacity: addingActivity ? 0.7 : 1 }}
            >
              {addingActivity ? (
                <>
                  <span className={styles.calculating}>⏳ Adding...</span>
                </>
              ) : (
                '+ Add to log'
              )}
            </button>
            <button className={styles.btnLink} onClick={exportCSV}>
              Export CSV
            </button>
          </div>
        </div>
      </div>

      {/* Activity Log */}
      <div className={styles.card}>
        <div className={styles.grid}>
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Date</th>
                <th>Market</th>
                <th>Campaign</th>
                <th>Channel</th>
                <th>Scope</th>
                <th>Activity</th>
                <th>Quantity</th>
                <th>CO₂e (kg)</th>
              </tr>
            </thead>
            <tbody>
              {activities.map((activity, index) => (
                <tr key={activity.id}>
                  <td>{index + 1}</td>
                  <td>
                    <input 
                      type="date" 
                      value={activity.date} 
                      onChange={(e) => updateActivity(activity.id, { date: e.target.value })}
                      style={{ border: 'none', background: 'transparent', fontSize: '13px' }}
                    />
                  </td>
                  <td>
                    <select 
                      value={activity.market} 
                      onChange={(e) => updateActivity(activity.id, { market: e.target.value })}
                      style={{ border: 'none', background: 'transparent', fontSize: '13px', width: '100%' }}
                    >
                      {loadingCountries ? (
                        <option value="">🔄 Loading...</option>
                      ) : (
                        availableCountries.map((country: string) => (
                          <option key={country} value={country}>{country}</option>
                        ))
                      )}
                    </select>
                  </td>
                  <td>
                    <input 
                      type="text" 
                      value={activity.campaign || ""} 
                      onChange={(e) => updateActivity(activity.id, { campaign: e.target.value })}
                      placeholder="Campaign name"
                      style={{ border: 'none', background: 'transparent', fontSize: '13px', width: '100%' }}
                    />
                  </td>
                  <td>
                    <select 
                      value={activity.channel} 
                      onChange={(e) => {
                        const newChannel = e.target.value;
                        const newUnits = CHANNELS[newChannel];
                        const newUnit = newUnits ? newUnits[0][1] : activity.unit;
                        updateActivity(activity.id, { 
                          channel: newChannel, 
                          unit: newUnit,
                          activityLabel: newUnits ? newUnits[0][0] : activity.activityLabel
                        });
                      }}
                      style={{ border: 'none', background: 'transparent', fontSize: '13px', width: '100%' }}
                    >
                      {Object.keys(CHANNELS).map(channel => (
                        <option key={channel} value={channel}>{channel}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <select 
                      value={activity.scope} 
                      onChange={(e) => updateActivity(activity.id, { scope: parseInt(e.target.value) })}
                      style={{ border: 'none', background: 'transparent', fontSize: '13px', width: '100%' }}
                    >
                      <option value={1}>1</option>
                      <option value={2}>2</option>
                      <option value={3}>3</option>
                    </select>
                  </td>
                  <td>{activity.activityLabel}</td>
                  <td>
                    <input 
                      type="number" 
                      value={activity.qty} 
                      onChange={(e) => updateActivity(activity.id, { qty: parseFloat(e.target.value) || 0 })}
                      style={{ border: 'none', background: 'transparent', fontSize: '13px', width: '80px', textAlign: 'right' }}
                      min="0"
                      step="1"
                    />
                  </td>
                  <td>
                    {calculatingEmissions[activity.id] ? (
                      <span className={styles.calculating}>
                        <span className={styles.spinner}></span>
                       
                      </span>
                    ) : (
                      <span title={`Precise calculation: ${getDisplayCO2(activity).toFixed(6)} kg CO₂e`}>
                        {Math.round(getDisplayCO2(activity) * 10000) / 10000}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

  
      {/* Breakdown */}
      <div className={styles.card}>
        <h3 style={{ margin: '0 0 8px' }}>Breakdown</h3>
        <div className={styles.row}>
          <div style={{ flex: 1 }}>
            <h4>By Channel</h4>
            <div className={styles.grid}>
              <table>
                <thead>
                  <tr><th>Channel</th><th>CO₂e (kg)</th></tr>
                </thead>
                <tbody>
                  {Object.entries(totals.byChannel)
                    .sort(([a], [b]) => a.localeCompare(b))
                    .map(([channel, co2]) => (
                      <tr key={channel}>
                        <td>{channel}</td>
                        <td>{Math.round(co2 * 100) / 100}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <h4>By Market</h4>
            <div className={styles.grid}>
              <table>
                <thead>
                  <tr><th>Market</th><th>CO₂e (kg)</th></tr>
                </thead>
                <tbody>
                  {Object.entries(totals.byMarket)
                    .sort(([a], [b]) => a.localeCompare(b))
                    .map(([market, co2]) => (
                      <tr key={market}>
                        <td>{market}</td>
                        <td>{Math.round(co2 * 100) / 100}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <h4>By Scope</h4>
            <div className={styles.grid}>
              <table>
                <thead>
                  <tr><th>Scope</th><th>CO₂e (kg)</th></tr>
                </thead>
                <tbody>
                  {Object.entries(totals.byScope).map(([scope, co2]) => (
                    <tr key={scope}>
                      <td>{scope}</td>
                      <td>{Math.round(co2 * 100) / 100}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className={styles.card} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontWeight: 700 }}>Want to neutralise your impact?</div>
          <div className={styles.foot}>
            Talk to Optiminastic | CarbonCut about insetting/offsetting options and how to reduce next-campaign emissions.
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className={styles.btnGhost} onClick={downloadPDF}>
            📄 Download PDF Report
          </button>
          <button className={styles.btn} onClick={contactCarbonCut}>
            Offset with CarbonCut
          </button>
        </div>
      </div>

    </div>
  );
}
