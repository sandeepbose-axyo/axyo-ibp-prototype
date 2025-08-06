import React, { useState, useEffect, useMemo } from 'react';
// Import Recharts components
import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Area, BarChart, Cell, ReferenceArea, Label, Dot } from 'recharts';

// --- ICONS ------------------------------------------------------------------
// Using inline SVGs for icons to keep the component self-contained.
const HomeIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
);
const BarChartIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/></svg>
);
const PackageIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16.5 9.4a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z"/><path d="M19 13.3a9 9 0 1 1-14 0"/><path d="M12 17.5v5"/><path d="M8.5 19.5h7"/></svg>
);
const DollarSignIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
);
const BeakerIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M4.5 3h15"/><path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3"/><path d="M6 14h12"/></svg>
);
const PanelLeftCloseIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>
);
const PanelRightCloseIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/></svg>
);
const SparklesIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m12 3-1.9 5.8-5.8 1.9 5.8 1.9L12 18l1.9-5.8 5.8-1.9-5.8-1.9L12 3z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
);
const SendIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
);
const ArrowUpIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
);
const ArrowDownIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>
);
const ChevronDownIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m6 9 6 6 6-6"/></svg>
);
const ChevronRightIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m9 18 6-6-6-6"/></svg>
);
const AlertTriangleIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
);
const Share2Icon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>
);
const UploadCloudIcon = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M12 12v9"/><path d="m16 16-4-4-4 4"/></svg>
);
import axyoLogoSrc from './assets/axyo-logo.png';

const AxyoLogo = (props) => (
    <img src={axyoLogoSrc} alt="Axyo Logo" {...props} />
);


// --- MOCK DATA --------------------------------------------------------------
const generatePlanData = (varianceFactor) => ({
    chartData: Array.from({ length: 24 }, (_, i) => {
        const month = new Date(2025, i, 1).toLocaleString('default', { month: 'short' });
        return {
            name: month,
            revenue: (800 + Math.sin(i / 4) * 50 + Math.random() * 30) * varianceFactor,
            margin: (41 + Math.cos(i / 6) * 2 + Math.random() * 1) * varianceFactor,
            inventory: (110 - Math.sin(i / 3) * 15 + Math.random() * 10) * varianceFactor,
        };
    }),
    demandChartData: Array.from({ length: 24 }, (_, i) => {
        const month = new Date(2024, i, 1).toLocaleString('default', { month: 'short' });
        const base = 100 + Math.sin(i / 3) * 20 + Math.random() * 15;
        const aiForecast = (base * 1.1 + Math.cos(i / 2) * 5) * varianceFactor;
        return {
            name: month,
            historical: i < 12 ? base * varianceFactor : null,
            aiForecast: i >= 12 ? aiForecast : null,
            plannerOverride: i === 15 || i === 16 ? aiForecast * 1.15 : null,
            confidence: i >= 12 ? [aiForecast * 0.9, aiForecast * 1.2] : null,
        };
    }),
    supplyChartData: (() => {
        let onHand = 120 * varianceFactor;
        return Array.from({ length: 24 }, (_, i) => {
            const month = new Date(2025, i, 1).toLocaleString('default', { month: 'short' });
            const demand = (80 + Math.sin(i / 3) * 10 + Math.random() * 5) * varianceFactor;
            const supply = ((i % 2 === 0) ? (90 + Math.random() * 10) : 75) * varianceFactor;
            onHand = onHand + supply - demand;
            return {
                name: month,
                onHandInventory: onHand,
                safetyStock: (50 + Math.cos(i / 4) * 5) * varianceFactor,
                inboundSupply: supply,
                outboundDemand: demand,
            };
        });
    })(),
});

const initialMockData = {
    currentPlan: generatePlanData(1),
    previousPlan: generatePlanData(0.95),
    kpiData: {
        revenue: { title: "Projected Revenue", value: "$850.5M", change: "+$5.2M", isPositive: true },
        margin: { title: "Gross Margin", value: "42.1%", change: "-0.8%", isPositive: false },
        cash: { title: "Cash on Hand", value: "$120.3M", change: "-$10.1M", isPositive: false },
        delivery: { title: "On-Time Delivery", value: "98.2%", change: "+1.5%", isPositive: true },
    },
    cashFlowData: [
        { name: 'Beginning Cash', value: 120 },
        { name: 'AR Collections', value: 350 },
        { name: 'Other Inflows', value: 50 },
        { name: 'AP Payments', value: -180 },
        { name: 'Payroll', value: -90 },
        { name: 'OpEx', value: -45 },
    ],
    forecastDrivers: [
        { name: "Seasonality", impact: 2500, isPositive: true },
        { name: "Recent Promotion", impact: 1200, isPositive: true },
        { name: "Competitor Promotion", impact: -800, isPositive: false },
        { name: "LME Copper Index Trend", impact: -550, isPositive: false },
    ].sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact)),
    healthMonitorData: [
        { name: "Demand Health", status: "ok" },
        { name: "Supply Health", status: "risk" },
        { name: "Financial Health", status: "ok" },
    ],
    aiInsightsData: [
        { title: "Supplier Lead Time Increased", description: "Lead time for Supplier 'Global Components' has increased by 8 days, posing a $2.1M revenue risk in Q3.", type: "risk" },
        { title: "Inventory Optimization", description: "Reduce safety stock for Product Family 'XR-7' by 12% to free up $1.5M in working capital with minimal impact on service level.", type: "opportunity" },
        { title: "Commodity Price Fluctuation", description: "The LME Copper Index is up 7%, which will negatively impact margins on all 'CX' series products next quarter.", type: "risk" },
    ],
    hierarchyData: {
        demand: [
            { name: "Product Family", children: [
                { name: "XR-7 Series", children: [{ name: "SKU-XR7-001" }, { name: "SKU-XR7-002" }] },
                { name: "CX-Series", children: [{ name: "SKU-CX5-A" }, { name: "SKU-CX5-B" }] },
            ]},
            { name: "Geography", children: [
                { name: "North America", children: [{ name: "USA" }, { name: "Canada" }] },
                { name: "Europe", children: [{ name: "Germany" }, { name: "France" }] },
            ]}
        ],
        supply: [
            { name: "Supplier", children: [{ name: "Global Components" }, { name: "Advanced Materials" }] },
            { name: "Warehouse", children: [{ name: "WH-01 (USA)" }, { name: "WH-02 (EU)" }] },
        ],
        financial: [
            { name: "Legal Entity", children: [{ name: "Axyo Inc." }, { name: "Axyo GmbH" }] },
            { name: "Department", children: [{ name: "Sales" }, { name: "Operations" }] },
        ]
    }
};


// --- Reusable UI Components -----------------------------------------------

const Card = ({ children, className = '' }) => (
  <div className={`bg-slate-900/70 border border-slate-800 rounded-xl shadow-lg ${className}`}>
    {children}
  </div>
);
const CardHeader = ({ children, className = '' }) => (
  <div className={`p-4 sm:p-6 border-b border-slate-800 ${className}`}>
    {children}
  </div>
);
const CardContent = ({ children, className = '' }) => (
  <div className={`p-4 sm:p-6 ${className}`}>
    {children}
  </div>
);
const CardTitle = ({ children, className = '' }) => (
  <h3 className={`text-base sm:text-lg font-bold text-slate-100 ${className}`}>
    {children}
  </h3>
);
const Button = ({ children, className = '', ...props }) => (
    <button className={`px-4 py-2 text-sm font-semibold text-white bg-[#0D0DB7] rounded-md hover:bg-blue-600 transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed ${className}`} {...props}>
        {children}
    </button>
);

const PlanComparisonToggle = ({ isEnabled, onToggle }) => (
    <div className="flex items-center gap-2">
      <span className="text-xs font-medium text-slate-400">Compare Plan</span>
      <button 
        onClick={() => onToggle(!isEnabled)} 
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-blue-500 ${isEnabled ? 'bg-blue-600' : 'bg-slate-700'}`}
      >
        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
      </button>
    </div>
);

const AnnotationModal = ({ position, onSave, onClose }) => {
    const [comment, setComment] = useState('');

    if (!position) return null;

    const handleSave = () => {
        if (comment.trim()) {
            onSave(comment);
        }
    };

    return (
        <div 
            className="fixed z-50 p-4 bg-slate-800 border border-slate-700 rounded-lg shadow-2xl"
            style={{ left: position.x, top: position.y }}
        >
            <h4 className="text-sm font-bold text-slate-100 mb-2">Add Annotation</h4>
            <textarea 
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D0DB7]"
                placeholder="Add comment... e.g., @Supply_Planner"
                rows={3}
            />
            <div className="flex justify-end gap-2 mt-2">
                <button onClick={onClose} className="px-3 py-1 text-xs text-slate-300 hover:bg-slate-700 rounded-md">Cancel</button>
                <button onClick={handleSave} className="px-3 py-1 text-xs text-white bg-[#0D0DB7] rounded-md">Save</button>
            </div>
        </div>
    );
};


// --- Main Application Components -------------------------------------------

const NavSidebar = ({ isCollapsed, onToggle, activeView, setActiveView }) => {
  const navItems = [
    { id: 'command-center', label: 'Command Center', icon: HomeIcon },
    { id: 'demand-workspace', label: 'Demand Workspace', icon: BarChartIcon },
    { id: 'supply-workspace', label: 'Supply Workspace', icon: PackageIcon },
    { id: 'financial-workspace', label: 'Financial Workspace', icon: DollarSignIcon },
    { id: 'scenario-sandbox', label: 'Scenario Sandbox', icon: BeakerIcon },
  ];
  return (
   <aside className={`flex flex-col bg-slate-950 border-r border-slate-800 transition-all duration-300 ease-in-out ${isCollapsed ? 'w-20' : 'w-64'}`}>
      <div className={`flex items-center h-16 px-4 border-b border-slate-800 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        {!isCollapsed && (
            <div className="flex items-center gap-3">
                {/* Adjust the class here and remove the h1 tag below */}
                <AxyoLogo className="w-24 h-auto" />
            </div>
        )}
        <button onClick={onToggle} className="p-2 rounded-md text-slate-400 hover:bg-slate-800 hover:text-slate-100">
          <PanelLeftCloseIcon className="h-5 w-5" />
        </button>
      </div>
      <nav className="flex flex-col gap-2 p-4">
        {navItems.map(item => (
          <a
            key={item.id}
            href="#"
            onClick={(e) => { e.preventDefault(); setActiveView(item.id); }}
            title={isCollapsed ? item.label : ''}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors duration-200 ${isCollapsed ? 'justify-center' : ''} ${
              activeView === item.id
                ? 'bg-[#0D0DB7]/20 text-blue-300'
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
            }`}
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {!isCollapsed && <span>{item.label}</span>}
          </a>
        ))}
      </nav>
    </aside>
  );
};

const CoPilotSidebar = ({ isCollapsed }) => {
    return (
        <aside className={`flex flex-col bg-slate-950 border-l border-slate-800 transition-all duration-300 ease-in-out ${isCollapsed ? 'w-0 hidden' : 'w-80'}`}>
            <div className="flex items-center h-16 px-4 border-b border-slate-800 flex-shrink-0">
                <SparklesIcon className="h-6 w-6 text-purple-400" />
                <h2 className="text-lg font-bold text-slate-100 ml-2">AI Co-pilot</h2>
            </div>
            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-6">
                <div>
                    <h3 className="text-sm font-semibold text-slate-400 mb-3">Contextual Insights</h3>
                    <div className="flex flex-col gap-3">
                        <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
                            <p className="text-sm text-amber-300 font-semibold">Margin Risk Detected</p>
                            <p className="text-xs text-slate-300 mt-1">Gross margin on Product Line A is projected to drop by 3% next quarter due to rising material costs.</p>
                        </div>
                        <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
                            <p className="text-sm text-green-400 font-semibold">Opportunity: Reduce Inventory</p>
                            <p className="text-xs text-slate-300 mt-1">Demand volatility for Component Z has decreased. Consider reducing safety stock by 15% to free up $250K in cash.</p>
                        </div>
                    </div>
                </div>
                <div className="flex-1 flex flex-col min-h-0">
                    <h3 className="text-sm font-semibold text-slate-400 mb-3">Ask Axyo</h3>
                    <div className="flex-1 bg-slate-900 rounded-lg p-3 text-xs flex flex-col gap-3 border border-slate-800">
                        <div className="self-start bg-slate-700 p-2 rounded-md">What's driving the margin risk?</div>
                        <div className="self-end bg-[#0D0DB7]/50 text-slate-100 p-2 rounded-md">The risk is driven by a 12% increase in the LME Copper Index, which impacts 3 key components in Product Line A.</div>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                        <input type="text" placeholder="Ask a question..." className="flex-1 bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D0DB7]" />
                        <button className="p-2 bg-[#0D0DB7] text-white rounded-md hover:bg-blue-600">
                            <SendIcon className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>
        </aside>
    );
};


// --- Page-level Components ------------------------------------------------

const PageTitle = ({ title, subtitle }) => (
    <div className="border-b border-slate-800 pb-4 mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-100">{title}</h1>
        <p className="mt-2 text-slate-400 text-sm sm:text-base">{subtitle}</p>
    </div>
);

const KpiCard = ({ title, value, change, isPositive }) => (
    <Card>
        <CardHeader>
            <CardTitle className="text-slate-400 font-medium">{title}</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-3xl font-bold text-slate-50">{value}</p>
            <div className={`mt-2 flex items-center gap-1 text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                {isPositive ? <ArrowUpIcon className="h-4 w-4" /> : <ArrowDownIcon className="h-4 w-4" />}
                <span>{change} vs previous plan</span>
            </div>
        </CardContent>
    </Card>
);

const TreeItem = ({ item, level = 0 }) => {
    const [isOpen, setIsOpen] = useState(false);
    const hasChildren = item.children && item.children.length > 0;

    return (
        <div>
            <div 
                className="flex items-center p-2 rounded-md hover:bg-slate-800/50 cursor-pointer"
                style={{ paddingLeft: `${level * 1.5 + 0.5}rem` }}
                onClick={() => hasChildren && setIsOpen(!isOpen)}
            >
                {hasChildren && (
                    isOpen ? <ChevronDownIcon className="h-4 w-4 mr-2 flex-shrink-0" /> : <ChevronRightIcon className="h-4 w-4 mr-2 flex-shrink-0" />
                )}
                <span className="text-sm text-slate-300">{item.name}</span>
            </div>
            {hasChildren && isOpen && (
                <div>
                    {item.children.map(child => <TreeItem key={child.name} item={child} level={level + 1} />)}
                </div>
            )}
        </div>
    );
};

// --- Module View Components -----------------------------------------------

const CommandCenter = ({ mockData, compareMode, setCompareMode, annotations, handleAnnotation }) => {
    const { kpiData, healthMonitorData, aiInsightsData, currentPlan, previousPlan } = mockData;

    const combinedData = useMemo(() => {
        return currentPlan.chartData.map((current, index) => ({
            ...current,
            previousRevenue: previousPlan.chartData[index].revenue,
            previousMargin: previousPlan.chartData[index].margin,
            previousInventory: previousPlan.chartData[index].inventory,
        }));
    }, [currentPlan, previousPlan]);

    const statusColors = { ok: "bg-green-500", risk: "bg-amber-500", danger: "bg-red-500" };
    const insightColors = { opportunity: "border-l-green-400", risk: "border-l-amber-400" };
    
    const CustomizedDot = (props) => {
        const { cx, cy, payload, dataKey } = props;
        const annotation = annotations.find(a => a.dataKey === dataKey && a.xValue === payload.name);
        if (annotation) {
            return (
                 <g className="group cursor-pointer">
                    <Dot cx={cx} cy={cy} r={5} fill="#f59e0b" />
                    <foreignObject x={cx - 100} y={cy - 60} width="200" height="50" className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="bg-slate-800 text-white text-xs p-2 rounded shadow-lg">
                            {annotation.comment}
                        </div>
                    </foreignObject>
                </g>
            );
        }
        return <Dot cx={cx} cy={cy} r={0} />;
    };


    return (
        <div className="p-4 sm:p-8">
            <PageTitle 
                title="Enterprise Command Center" 
                subtitle="A C-level view of the integrated business plan, highlighting top-line KPIs and key risks." 
            />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
                <KpiCard {...kpiData.revenue} />
                <KpiCard {...kpiData.margin} />
                <KpiCard {...kpiData.cash} />
                <KpiCard {...kpiData.delivery} />
            </div>

            <Card className="mb-6 sm:mb-8">
                <CardHeader className="flex justify-between items-center">
                    <CardTitle>Integrated Plan Chart (24-Month Horizon)</CardTitle>
                    <PlanComparisonToggle isEnabled={compareMode} onToggle={setCompareMode} />
                </CardHeader>
                <CardContent>
                    <div className="h-96" onContextMenu={(e) => e.preventDefault()}>
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={combinedData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }} onContextMenu={(e) => handleAnnotation(e, 'revenue')}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                                <YAxis yAxisId="left" label={{ value: 'Revenue ($M)', angle: -90, position: 'insideLeft', fill: '#94a3b8' }} stroke="#94a3b8" fontSize={12} />
                                <YAxis yAxisId="right" orientation="right" label={{ value: 'Margin (%)', angle: -90, position: 'insideRight', fill: '#94a3b8' }} stroke="#94a3b8" fontSize={12} />
                                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                <Legend wrapperStyle={{ fontSize: '14px' }}/>
                                <Bar yAxisId="left" dataKey="revenue" name="Revenue ($M)" barSize={20} fill="#0D0DB7" />
                                {compareMode && <Line yAxisId="left" type="monotone" dataKey="previousRevenue" name="Prev. Revenue" stroke="#64748b" strokeDasharray="3 3" dot={false} />}
                                <Line yAxisId="right" type="monotone" dataKey="margin" name="Gross Margin (%)" stroke="#84cc16" dot={<CustomizedDot annotations={annotations} dataKey="margin" />} />
                                {compareMode && <Line yAxisId="right" type="monotone" dataKey="previousMargin" name="Prev. Margin" stroke="#a16207" strokeDasharray="3 3" dot={false} />}
                                <Line yAxisId="left" type="monotone" dataKey="inventory" name="Inventory ($M)" stroke="#a78bfa" strokeDasharray="5 5" dot={<CustomizedDot annotations={annotations} dataKey="inventory" />} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader><CardTitle>Enterprise Health Monitor</CardTitle></CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {healthMonitorData.map(item => (
                                <div key={item.name} className="p-4 rounded-lg bg-slate-800/50">
                                    <div className="flex items-center justify-between">
                                        <p className="font-semibold text-slate-200">{item.name}</p>
                                        <div className={`w-3 h-3 rounded-full ${statusColors[item.status]}`}></div>
                                    </div>
                                    <p className={`mt-2 text-2xl font-bold ${item.status === 'ok' ? 'text-green-400' : 'text-amber-400'}`}>{item.status.toUpperCase()}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
                <div>
                     <Card>
                        <CardHeader><CardTitle>Top AI Insights</CardTitle></CardHeader>
                        <CardContent className="flex flex-col gap-4">
                            {aiInsightsData.map((insight, index) => (
                                <div key={index} className={`p-3 bg-slate-800/50 rounded-md border-l-4 ${insightColors[insight.type]}`}>
                                    <p className="font-semibold text-sm text-slate-100">{insight.title}</p>
                                    <p className="text-xs text-slate-400 mt-1">{insight.description}</p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

const DemandWorkspace = ({ mockData, compareMode, setCompareMode, annotations, handleAnnotation }) => {
    const [showAlert, setShowAlert] = useState(false);
    const [timeHorizon, setTimeHorizon] = useState(24);

    const combinedData = useMemo(() => {
        return mockData.currentPlan.demandChartData.map((current, index) => ({
            ...current,
            previousAiForecast: mockData.previousPlan.demandChartData[index].aiForecast,
        })).slice(0, timeHorizon);
    }, [timeHorizon, mockData.currentPlan, mockData.previousPlan]);
    
    const CustomizedDot = ({ cx, cy, payload, dataKey }) => {
        const annotation = annotations.find(a => a.dataKey === dataKey && a.xValue === payload.name);
        if (annotation) {
            return (
                <g className="group cursor-pointer">
                    <Dot cx={cx} cy={cy} r={5} fill="#f59e0b" />
                    <foreignObject x={cx - 100} y={cy - 60} width="200" height="50" className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="bg-slate-800 text-white text-xs p-2 rounded shadow-lg">
                            {annotation.comment}
                        </div>
                    </foreignObject>
                </g>
            );
        }
        return <Dot cx={cx} cy={cy} r={0} />;
    };


    return (
        <div className="p-4 sm:p-8 h-full flex flex-col">
            <PageTitle title="Demand Planning Workspace" subtitle="Create the most accurate commercial forecast possible and understand its drivers." />
            <div className="flex-1 grid grid-cols-12 gap-6 h-full min-h-0">
                <div className="col-span-12 lg:col-span-3 h-full min-h-0">
                    <Card className="h-full flex flex-col">
                        <CardHeader><CardTitle>Hierarchy Navigator</CardTitle></CardHeader>
                        <CardContent className="flex-1 overflow-y-auto">
                           {mockData.hierarchyData.demand.map(item => <TreeItem key={item.name} item={item} />)}
                        </CardContent>
                    </Card>
                </div>
                <div className="col-span-12 lg:col-span-6 h-full flex flex-col gap-6 min-h-0">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card><CardContent><p className="text-center text-sm">WAPE: 12.5%</p></CardContent></Card>
                        <Card><CardContent><p className="text-center text-sm">Forecast Bias: +2.1%</p></CardContent></Card>
                        <Card><CardContent><p className="text-center text-sm">Forecast Value Add: +8.3%</p></CardContent></Card>
                    </div>
                    <Card className="flex-1 flex flex-col min-h-0">
                        <CardHeader className="flex justify-between items-center">
                            <CardTitle>Main Forecast Chart</CardTitle>
                            <div className="flex items-center gap-4">
                                <PlanComparisonToggle isEnabled={compareMode} onToggle={setCompareMode} />
                                <div className="flex items-center gap-1 bg-slate-800/50 p-1 rounded-md">
                                    {[6, 12, 24].map(h => (
                                        <button 
                                            key={h}
                                            onClick={() => setTimeHorizon(h)}
                                            className={`px-3 py-1 text-xs font-semibold rounded ${timeHorizon === h ? 'bg-[#0D0DB7] text-white' : 'text-slate-300 hover:bg-slate-700'}`}
                                        >
                                            {h}M
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-1 flex flex-col">
                           <div className="flex-1 w-full h-full" onContextMenu={(e) => e.preventDefault()}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <ComposedChart data={combinedData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }} onContextMenu={(e) => handleAnnotation(e, 'aiForecast')}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                                        <YAxis stroke="#94a3b8" fontSize={12} />
                                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                        <Legend wrapperStyle={{ fontSize: '14px' }}/>
                                        <Area type="monotone" dataKey="confidence" name="Confidence Interval" fill="#4f46e5" stroke="transparent" fillOpacity={0.2} />
                                        <Bar dataKey="historical" name="Historical Actuals" barSize={20} fill="#64748b" />
                                        <Line type="monotone" dataKey="aiForecast" name="AI Baseline" stroke="#3b82f6" strokeWidth={2} dot={<CustomizedDot dataKey="aiForecast" annotations={annotations} />} />
                                        {compareMode && <Line type="monotone" dataKey="previousAiForecast" name="Prev. AI Baseline" stroke="#64748b" strokeWidth={2} strokeDasharray="3 3" dot={false} />}
                                        <Line type="monotone" dataKey="plannerOverride" name="Planner Override" stroke="#84cc16" strokeWidth={2} strokeDasharray="3 3" dot={<CustomizedDot dataKey="plannerOverride" annotations={annotations} />} />
                                    </ComposedChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader><CardTitle>Top Forecast Drivers</CardTitle></CardHeader>
                        <CardContent>
                           <ResponsiveContainer width="100%" height={150}>
                                <BarChart layout="vertical" data={mockData.forecastDrivers} margin={{ top: 5, right: 20, bottom: 5, left: 50 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                                    <XAxis type="number" stroke="#94a3b8" fontSize={12} />
                                    <YAxis type="category" dataKey="name" stroke="#94a3b8" fontSize={12} width={100} axisLine={false} tickLine={false} />
                                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                    <Bar dataKey="impact" name="Impact (Units)">
                                        {mockData.forecastDrivers.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.isPositive ? '#22c55e' : '#ef4444'} />
                                        ))}
                                    </Bar>
                                </BarChart>
                           </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>
                <div className="col-span-12 lg:col-span-3 h-full">
                    <Card className="h-full flex flex-col">
                        <CardHeader><CardTitle>AI Insights & Controls</CardTitle></CardHeader>
                        <CardContent className="flex-1 flex flex-col gap-4 overflow-y-auto">
                            <div>
                                <h4 className="text-sm font-semibold text-slate-300 mb-2">AI Driver Analysis</h4>
                                <p className="text-xs text-slate-400 p-3 bg-slate-800/50 rounded-md">The AI forecast is high due to strong seasonality (+2,500 units) and recent promotional activity (+1,200 units).</p>
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold text-slate-300 mb-2">Forecast Override</h4>
                                <Button className="w-full" onClick={() => setShowAlert(true)}>
                                    Simulate Override
                                </Button>
                            </div>
                            {showAlert && (
                                <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 transition-all duration-300">
                                    <div className="flex items-start gap-3">
                                        <AlertTriangleIcon className="h-5 w-5 mt-0.5 flex-shrink-0"/>
                                        <div>
                                            <p className="font-bold text-sm">Downstream Impact Alert</p>
                                            <p className="text-xs mt-1">This forecast increase is projected to cause a stockout of Component Z in the Supply Plan.</p>
                                            <button onClick={() => setShowAlert(false)} className="text-xs mt-2 font-semibold underline">Dismiss</button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

const SupplyWorkspace = ({ mockData, compareMode, setCompareMode, annotations, handleAnnotation }) => {
    const { currentPlan, previousPlan } = mockData;

    const combinedData = useMemo(() => {
        return currentPlan.supplyChartData.map((current, index) => ({
            ...current,
            previousOnHandInventory: previousPlan.supplyChartData[index].onHandInventory,
        }));
    }, [currentPlan, previousPlan]);

    const stockoutRiskAreas = useMemo(() => {
        const risks = [];
        let startIndex = -1;
        combinedData.forEach((d, i) => {
            if (d.onHandInventory < d.safetyStock && startIndex === -1) {
                startIndex = i;
            } else if (d.onHandInventory >= d.safetyStock && startIndex !== -1) {
                risks.push({ x1: combinedData[startIndex].name, x2: d.name });
                startIndex = -1;
            }
        });
        if (startIndex !== -1) {
            risks.push({ x1: combinedData[startIndex].name, x2: combinedData[combinedData.length - 1].name });
        }
        return risks;
    }, [combinedData]);
    
    const CustomizedDot = ({ cx, cy, payload, dataKey }) => {
        const annotation = annotations.find(a => a.dataKey === dataKey && a.xValue === payload.name);
        if (annotation) {
            return (
                 <g className="group cursor-pointer">
                    <Dot cx={cx} cy={cy} r={5} fill="#f59e0b" />
                    <foreignObject x={cx - 100} y={cy - 60} width="200" height="50" className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="bg-slate-800 text-white text-xs p-2 rounded shadow-lg">
                            {annotation.comment}
                        </div>
                    </foreignObject>
                </g>
            );
        }
        return <Dot cx={cx} cy={cy} r={0} />;
    };

    return (
        <div className="p-4 sm:p-8 h-full flex flex-col">
            <PageTitle title="Supply Planning Workspace" subtitle="Translate demand into an optimal fulfillment and inventory plan." />
             <div className="flex-1 grid grid-cols-12 gap-6 h-full">
                <div className="col-span-12 lg:col-span-3 h-full">
                    <Card className="h-full flex flex-col">
                        <CardHeader><CardTitle>Hierarchy Navigator</CardTitle></CardHeader>
                        <CardContent className="flex-1 overflow-y-auto">
                            {mockData.hierarchyData.supply.map(item => <TreeItem key={item.name} item={item} />)}
                        </CardContent>
                    </Card>
                </div>
                <div className="col-span-12 lg:col-span-9 h-full flex flex-col gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card><CardContent><p className="text-center text-sm">Projected OTD: 97.8%</p></CardContent></Card>
                        <Card><CardContent><p className="text-center text-sm">Inventory Turns: 4.2</p></CardContent></Card>
                        <Card><CardContent><p className="text-center text-sm">At-Risk POs: 12</p></CardContent></Card>
                    </div>
                    <Card className="flex-1">
                        <CardHeader className="flex justify-between items-center">
                            <CardTitle>Inventory & Supply Chart (24-Month Horizon)</CardTitle>
                             <PlanComparisonToggle isEnabled={compareMode} onToggle={setCompareMode} />
                        </CardHeader>
                        <CardContent>
                            <div className="h-96" onContextMenu={(e) => e.preventDefault()}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <ComposedChart data={combinedData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }} onContextMenu={(e) => handleAnnotation(e, 'onHandInventory')}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                                        <YAxis label={{ value: 'Units', angle: -90, position: 'insideLeft', fill: '#94a3b8' }} stroke="#94a3b8" fontSize={12} />
                                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                        <Legend wrapperStyle={{ fontSize: '14px' }}/>
                                        
                                        {stockoutRiskAreas.map((area, i) => (
                                            <ReferenceArea key={i} x1={area.x1} x2={area.x2} yAxisId="0" stroke="none" fill="#ef4444" fillOpacity={0.2}>
                                                 <Label value="Stockout Risk" position="insideTop" fill="#ef4444" fontSize={12} dy={-5} />
                                            </ReferenceArea>
                                        ))}

                                        <Bar dataKey="inboundSupply" name="Inbound Supply" barSize={10} fill="#22c55e" fillOpacity={0.6} />
                                        <Bar dataKey="outboundDemand" name="Outbound Demand" barSize={10} fill="#f87171" fillOpacity={0.6} />
                                        
                                        <Line type="monotone" dataKey="onHandInventory" name="On-Hand Inventory" stroke="#3b82f6" strokeWidth={2} dot={<CustomizedDot dataKey="onHandInventory" annotations={annotations} />} />
                                        {compareMode && <Line type="monotone" dataKey="previousOnHandInventory" name="Prev. On-Hand" stroke="#64748b" strokeWidth={2} strokeDasharray="3 3" dot={false} />}
                                        <Line type="monotone" dataKey="safetyStock" name="Safety Stock" stroke="#a855f7" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                                    </ComposedChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

const FinancialWorkspace = ({ mockData }) => {
    // This hook processes the simple cash flow data into a format suitable for a waterfall chart.
    const waterfallData = useMemo(() => {
        let cumulative = 0;
        const processed = mockData.cashFlowData.map(item => {
            const isPositive = item.value > 0;
            const start = isPositive ? cumulative : cumulative + item.value;
            const end = isPositive ? cumulative + item.value : cumulative;
            cumulative += item.value;
            return { ...item, range: [start, end] };
        });

        processed.push({ name: 'Ending Cash', value: cumulative, range: [0, cumulative] });
        return processed;
    }, [mockData.cashFlowData]);

    const getBarColor = (entry) => {
        if (entry.name === 'Beginning Cash' || entry.name === 'Ending Cash') return '#0D0DB7';
        return entry.value > 0 ? '#22c55e' : '#ef4444';
    };

    return (
        <div className="p-4 sm:p-8 h-full flex flex-col">
            <PageTitle title="Financial Planning Workspace" subtitle="Consolidate operational plans into a comprehensive financial forecast." />
             <div className="flex-1 grid grid-cols-12 gap-6 h-full">
                <div className="col-span-12 lg:col-span-3 h-full">
                    <Card className="h-full flex flex-col">
                        <CardHeader><CardTitle>Hierarchy Navigator</CardTitle></CardHeader>
                        <CardContent className="flex-1 overflow-y-auto">
                            {mockData.hierarchyData.financial.map(item => <TreeItem key={item.name} item={item} />)}
                        </CardContent>
                    </Card>
                </div>
                <div className="col-span-12 lg:col-span-9 h-full flex flex-col gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card><CardContent><p className="text-center text-sm">EBITDA Margin: 21.3%</p></CardContent></Card>
                        <Card><CardContent><p className="text-center text-sm">Cash Conversion Cycle: 58 Days</p></CardContent></Card>
                        <Card><CardContent><p className="text-center text-sm">Working Capital: $210M</p></CardContent></Card>
                    </div>
                    <Card className="flex-1">
                        <CardHeader><CardTitle>Cash Flow Waterfall (Q1 2025)</CardTitle></CardHeader>
                        <CardContent>
                            <div className="h-96">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={waterfallData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <XAxis type="category" dataKey="name" stroke="#94a3b8" fontSize={12} />
                                        <YAxis label={{ value: 'Value ($M)', angle: -90, position: 'insideLeft', fill: '#94a3b8' }} stroke="#94a3b8" fontSize={12} />
                                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} formatter={(value, name, props) => [`${props.payload.value.toFixed(2)}M`, 'Change']}/>
                                        <Bar dataKey="range">
                                            {waterfallData.map((entry, index) => <Cell key={`cell-${index}`} fill={getBarColor(entry)} />)}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

const ScenarioSandbox = ({ mockData, savedScenarios, saveScenario, promoteScenario }) => {
    const [demandIncrease, setDemandIncrease] = useState(0);
    const [scenarioName, setScenarioName] = useState("");
    const [comparisonScenarioId, setComparisonScenarioId] = useState(null);

    const liveScenarioData = useMemo(() => {
        return mockData.currentPlan.chartData.map(d => ({
            ...d,
            simulatedRevenue: d.revenue * (1 + demandIncrease / 100)
        }));
    }, [demandIncrease, mockData.currentPlan]);

    const comparisonScenarioData = useMemo(() => {
        if (!comparisonScenarioId) return null;
        const scenarioToCompare = savedScenarios.find(s => s.id === comparisonScenarioId);
        if (!scenarioToCompare) return null;
        
        return mockData.currentPlan.chartData.map(d => ({
            name: d.name,
            comparedRevenue: d.revenue * (1 + scenarioToCompare.demandIncrease / 100)
        }));
    }, [comparisonScenarioId, savedScenarios, mockData.currentPlan]);

    const chartData = useMemo(() => {
        return liveScenarioData.map((live, index) => ({
            ...live,
            comparedRevenue: comparisonScenarioData ? comparisonScenarioData[index].comparedRevenue : null,
        }));
    }, [liveScenarioData, comparisonScenarioData]);

    const baselineTotalRevenue = mockData.currentPlan.chartData.reduce((sum, d) => sum + d.revenue, 0);
    const simulatedTotalRevenue = liveScenarioData.reduce((sum, d) => sum + d.simulatedRevenue, 0);
    const revenueImpact = simulatedTotalRevenue - baselineTotalRevenue;
    const inventoryImpact = revenueImpact * 0.25; 
    const cashImpact = revenueImpact * 0.15 - inventoryImpact;

    const formatCurrency = (value) => `$${value.toFixed(1)}M`;

    const handleSave = () => {
        if (scenarioName.trim()) {
            saveScenario({ name: scenarioName, demandIncrease });
            setScenarioName("");
        }
    };
    
    const handlePromote = () => {
       if(comparisonScenarioId) {
            const scenarioToPromote = savedScenarios.find(s => s.id === comparisonScenarioId);
            if(scenarioToPromote) {
                promoteScenario(scenarioToPromote);
                alert(`Scenario "${scenarioToPromote.name}" has been promoted to the new baseline plan.`);
            }
       } else {
           alert("Please select a saved scenario to promote.");
       }
    };

    const handleShare = () => {
        if(comparisonScenarioId) {
            const scenarioToShare = savedScenarios.find(s => s.id === comparisonScenarioId);
            if(scenarioToShare) {
                alert(`Sharing link for "${scenarioToShare.name}":\n\n/scenarios/${scenarioToShare.id}`);
            }
        } else {
            alert("Please select a saved scenario to share.");
        }
    };

    return (
        <div className="p-4 sm:p-8 h-full flex flex-col">
            <PageTitle 
                title="Scenario Sandbox" 
                subtitle="Model the system-wide impact of potential decisions and disruptions." 
            />
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
                <div className="lg:col-span-1 flex flex-col gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Scenario Levers</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col gap-6">
                            <div>
                                <h4 className="text-sm font-semibold text-blue-300 mb-3">Demand Levers</h4>
                                <div className="p-4 bg-slate-800/50 rounded-lg">
                                    <label htmlFor="demand-increase" className="block text-sm font-medium text-slate-300 mb-2">
                                        Unconstrained Demand Increase
                                    </label>
                                    <div className="flex items-center gap-4">
                                        <input id="demand-increase" type="range" min="0" max="50" value={demandIncrease} onChange={(e) => setDemandIncrease(Number(e.target.value))}
                                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer" />
                                        <span className="font-bold text-blue-300 w-12 text-right">{demandIncrease}%</span>
                                    </div>
                                </div>
                            </div>
                             <div>
                                <h4 className="text-sm font-semibold text-purple-300 mb-2">Pricing Levers</h4>
                                <div className="p-4 bg-slate-800/50 rounded-lg"><p className="text-slate-500 text-sm">Pricing controls placeholder...</p></div>
                            </div>
                             <div>
                                <h4 className="text-sm font-semibold text-green-300 mb-2">Supply Levers</h4>
                                <div className="p-4 bg-slate-800/50 rounded-lg"><p className="text-slate-500 text-sm">Supply controls placeholder...</p></div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader><CardTitle>Scenario Management</CardTitle></CardHeader>
                        <CardContent className="flex flex-col gap-4">
                            <div className="flex gap-2">
                                <input type="text" value={scenarioName} onChange={(e) => setScenarioName(e.target.value)} placeholder="Name your scenario..."
                                    className="flex-1 bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D0DB7]" />
                                <Button onClick={handleSave} disabled={!scenarioName.trim()}>Save</Button>
                            </div>
                            {savedScenarios.length > 0 && (
                                <>
                                    <div>
                                        <label className="text-sm font-medium text-slate-300 mb-2 block">Compare Saved Scenario</label>
                                        <select onChange={(e) => setComparisonScenarioId(e.target.value)} value={comparisonScenarioId || ''}
                                            className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0D0DB7]">
                                            <option value="">-- Select a scenario --</option>
                                            {savedScenarios.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                                        </select>
                                    </div>
                                    <div className="flex gap-2 justify-end">
                                        <Button onClick={handleShare} disabled={!comparisonScenarioId} className="bg-transparent border border-slate-600 hover:bg-slate-800 flex items-center"><Share2Icon className="h-4 w-4 mr-2"/>Share</Button>
                                        <Button onClick={handlePromote} disabled={!comparisonScenarioId} className="flex items-center"><UploadCloudIcon className="h-4 w-4 mr-2"/>Promote to Baseline</Button>
                                    </div>
                                </>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <div className="lg:col-span-2 flex flex-col gap-6">
                    <Card>
                        <CardHeader><CardTitle>Live Impact Visualization</CardTitle></CardHeader>
                        <CardContent>
                            <div className="h-96">
                               <ResponsiveContainer width="100%" height="100%">
                                    <ComposedChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                                        <YAxis label={{ value: 'Revenue ($M)', angle: -90, position: 'insideLeft', fill: '#94a3b8' }} stroke="#94a3b8" fontSize={12} />
                                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                        <Legend wrapperStyle={{ fontSize: '14px' }}/>
                                        <Area type="monotone" dataKey="revenue" name="Baseline Revenue" fill="#0D0DB7" stroke="#0D0DB7" fillOpacity={0.3} />
                                        <Line type="monotone" dataKey="simulatedRevenue" name="Live Simulation" stroke="#84cc16" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                                        {comparisonScenarioData && <Line type="monotone" dataKey="comparedRevenue" name="Compared Scenario" stroke="#f97316" strokeWidth={2} strokeDasharray="2 2" dot={false} />}
                                    </ComposedChart>
                               </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader><CardTitle>Cross-Functional Impact Summary</CardTitle></CardHeader>
                        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                           <div className="p-4 bg-slate-800/50 rounded-lg">
                                <p className="text-sm text-slate-400">Revenue Impact</p>
                                <p className={`text-2xl font-bold ${revenueImpact >= 0 ? 'text-green-400' : 'text-red-400'}`}>{revenueImpact >= 0 ? '+' : ''}{formatCurrency(revenueImpact)}</p>
                           </div>
                           <div className="p-4 bg-slate-800/50 rounded-lg">
                                <p className="text-sm text-slate-400">Inventory Investment</p>
                                <p className="text-2xl font-bold text-amber-400">+{formatCurrency(inventoryImpact)}</p>
                           </div>
                           <div className="p-4 bg-slate-800/50 rounded-lg">
                                <p className="text-sm text-slate-400">Net Cash Flow Impact</p>
                                <p className={`text-2xl font-bold ${cashImpact >= 0 ? 'text-green-400' : 'text-red-400'}`}>{cashImpact >= 0 ? '+' : ''}{formatCurrency(cashImpact)}</p>
                           </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};


/**
 * Main App Component
 */
export default function App() {
  const [activeView, setActiveView] = useState('command-center');
  const [isLeftSidebarCollapsed, setIsLeftSidebarCollapsed] = useState(true);
  const [isRightSidebarCollapsed, setIsRightSidebarCollapsed] = useState(true);
  const [compareMode, setCompareMode] = useState(false);
  const [mockDataState, setMockDataState] = useState(initialMockData);
  const [savedScenarios, setSavedScenarios] = useState([]);
  
  const [annotationState, setAnnotationState] = useState({
      visible: false,
      position: null,
      dataPoint: null,
      dataKey: null,
  });
  const [annotations, setAnnotations] = useState([]);
  const [lastMousePosition, setLastMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
        setLastMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);

    const link = document.createElement('link');
    link.href = "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap";
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    document.body.style.fontFamily = "'Manrope', sans-serif";

    return () => {
        window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const saveScenario = (scenario) => {
    setSavedScenarios(prev => [...prev, { ...scenario, id: `scenario_${Date.now()}` }]);
  };

  const promoteScenario = (scenarioToPromote) => {
    const newPlanData = generatePlanData(1 + scenarioToPromote.demandIncrease / 100);
    setMockDataState(prev => ({
        ...prev,
        previousPlan: prev.currentPlan,
        currentPlan: newPlanData,
    }));
  };
  
  const handleAnnotation = (rechartsEvent, dataKey) => {
      if (rechartsEvent && rechartsEvent.activePayload && rechartsEvent.activePayload.length > 0) {
          setAnnotationState({
              visible: true,
              position: lastMousePosition,
              dataPoint: rechartsEvent.activePayload[0].payload,
              dataKey: dataKey,
          });
      }
  };

  const saveAnnotation = (comment) => {
      setAnnotations(prev => [...prev, {
          comment,
          xValue: annotationState.dataPoint.name,
          dataKey: annotationState.dataKey,
      }]);
      closeAnnotationModal();
  };

  const closeAnnotationModal = () => {
      setAnnotationState({ visible: false, position: null, dataPoint: null, dataKey: null });
  };


  const renderActiveView = () => {
    const props = { 
        mockData: mockDataState,
        compareMode, 
        setCompareMode,
        savedScenarios,
        saveScenario,
        promoteScenario,
        annotations,
        handleAnnotation,
    };
    switch (activeView) {
      case 'command-center': return <CommandCenter {...props} />;
      case 'demand-workspace': return <DemandWorkspace {...props} />;
      case 'supply-workspace': return <SupplyWorkspace {...props} />;
      case 'financial-workspace': return <FinancialWorkspace {...props} />;
      case 'scenario-sandbox': return <ScenarioSandbox {...props} />;
      default: return <CommandCenter {...props} />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-900 text-slate-100">
      <style>{`body { font-family: 'Manrope', sans-serif; } .recharts-surface:hover { cursor: context-menu; }`}</style>
      
      <NavSidebar 
        isCollapsed={isLeftSidebarCollapsed}
        onToggle={() => setIsLeftSidebarCollapsed(!isLeftSidebarCollapsed)}
        activeView={activeView}
        setActiveView={setActiveView}
      />
      
      <main className="flex-1 overflow-y-auto flex flex-col min-w-0">
        {/* ---- This is the section we've updated ---- */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-slate-800 flex-shrink-0">
            <h2 className="text-base font-semibold text-slate-400">
                Integrated Business Planning (IBP) Prototype for MES
            </h2>
             <button onClick={() => setIsRightSidebarCollapsed(!isRightSidebarCollapsed)} className="p-2 rounded-md text-slate-400 hover:bg-slate-800 hover:text-slate-100">
                <PanelRightCloseIcon className="h-5 w-5" />
            </button>
        </div>
        {/* ---- End of updated section ---- */}

        <div className="flex-1 overflow-y-auto">
            {renderActiveView()}
        </div>
      </main>

      <CoPilotSidebar 
        isCollapsed={isRightSidebarCollapsed}
      />

      <AnnotationModal 
        position={annotationState.position}
        onSave={saveAnnotation}
        onClose={closeAnnotationModal}
      />
    </div>
  );
}
