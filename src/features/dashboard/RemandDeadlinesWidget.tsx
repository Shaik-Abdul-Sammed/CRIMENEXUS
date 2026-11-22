import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Clock, AlertOctagon, Scale, CheckCircle2, RefreshCw, Eye, Search, X, ChevronDown, ChevronUp, Filter } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { DocumentPreviewModal } from '../../components/common/DocumentPreviewModal';
import { sound } from '../../utils/soundEffects';

interface CustodyItem {
  id: number;
  case_id: string;
  suspect_id: string;
  suspect_name: string;
  police_station: string;
  remand_hours_remaining: number;
  charge_sheet_days_remaining: number;
  urgency: 'RED' | 'YELLOW' | 'GREEN';
  status: string;
}

interface CustodySummary {
  active_custody_total: number;
  magistrate_production_due_today: number;
  chargesheet_due_7_days: number;
  compliant_count: number;
}

export function RemandDeadlinesWidget() {
  const [summary, setSummary] = useState<CustodySummary>({
    active_custody_total: 6,
    magistrate_production_due_today: 1,
    chargesheet_due_7_days: 1,
    compliant_count: 4,
  });

  const [activeCustodies, setActiveCustodies] = useState<CustodyItem[]>([
    {
      id: 1,
      case_id: 'FIR-2026-CRIME-890',
      suspect_id: 'SUSP-RAJA-01',
      suspect_name: 'Rajan Verma',
      police_station: 'Cyber Crime PS, Sector 20',
      remand_hours_remaining: 3.0,
      charge_sheet_days_remaining: 45.0,
      urgency: 'RED',
      status: 'ACTIVE',
    },
    {
      id: 2,
      case_id: 'FIR-2026-DEL-8902',
      suspect_id: 'SUSP-VIKR-02',
      suspect_name: 'Vikram Malhotra @ Vicky',
      police_station: 'Crime Branch Sector 20',
      remand_hours_remaining: 6.0,
      charge_sheet_days_remaining: 5.2,
      urgency: 'YELLOW',
      status: 'ACTIVE',
    },
    {
      id: 3,
      case_id: 'FIR-2026-MUM-7701',
      suspect_id: 'SUSP-ASLA-03',
      suspect_name: 'Aslam Pathan',
      police_station: 'PS Nagpada, Mumbai',
      remand_hours_remaining: 14.0,
      charge_sheet_days_remaining: 52.0,
      urgency: 'GREEN',
      status: 'ACTIVE',
    },
    {
      id: 4,
      case_id: 'FIR-2026-BLR-5520',
      suspect_id: 'SUSP-PRIY-04',
      suspect_name: 'Priya Nair',
      police_station: 'Bengaluru Central Cyber PS',
      remand_hours_remaining: 20.0,
      charge_sheet_days_remaining: 58.0,
      urgency: 'GREEN',
      status: 'ACTIVE',
    },
  ]);

  const [loading, setLoading] = useState(false);
  const [selectedCaseForPreview, setSelectedCaseForPreview] = useState<CustodyItem | null>(null);
  const [urgencyFilter, setUrgencyFilter] = useState<'ALL' | 'RED' | 'YELLOW' | 'GREEN'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const isOfflineRef = useRef<boolean>(false);
  const consecutiveFailuresRef = useRef<number>(0);

  const fetchCustodyData = async () => {
    if (isOfflineRef.current && consecutiveFailuresRef.current % 3 !== 0) {
      consecutiveFailuresRef.current++;
      return;
    }

    setLoading(true);
    try {
      const baseURL = import.meta.env.VITE_API_BASE_URL || '/api/v1';
      const [sumRes, actRes] = await Promise.all([
        axios.get(`${baseURL}/legal/custody/summary`, { timeout: 15000 }),
        axios.get(`${baseURL}/legal/custody/active`, { timeout: 15000 }),
      ]);
      if (sumRes.data) setSummary(sumRes.data);
      if (actRes.data && Array.isArray(actRes.data) && actRes.data.length > 0) {
        setActiveCustodies(actRes.data);
      }
      isOfflineRef.current = false;
      consecutiveFailuresRef.current = 0;
    } catch {
      isOfflineRef.current = true;
      consecutiveFailuresRef.current++;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustodyData();
    const interval = setInterval(fetchCustodyData, 10000);
    return () => clearInterval(interval);
  }, []);

  // Strict deduplication by suspect name and case ID - prevents identical names from repeating
  const uniqueCustodies = useMemo(() => {
    const seenNames = new Set<string>();
    const list: CustodyItem[] = [];
    for (const item of activeCustodies) {
      if (item.case_id.startsWith('FIR-TEST-') || item.case_id.startsWith('CASE-REMAND-')) {
        continue;
      }
      const normalizedName = item.suspect_name.trim().toLowerCase();
      if (!seenNames.has(normalizedName)) {
        seenNames.add(normalizedName);
        list.push(item);
      }
    }
    return list;
  }, [activeCustodies]);

  // Real-time filtering by urgency and search query
  const filteredCustodies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return uniqueCustodies.filter((c) => {
      // Urgency filter
      const isRed = c.urgency === 'RED' || c.remand_hours_remaining <= 4.0;
      const isYellow = !isRed && (c.urgency === 'YELLOW' || c.charge_sheet_days_remaining <= 7.0);
      const isGreen = !isRed && !isYellow;

      if (urgencyFilter === 'RED' && !isRed) return false;
      if (urgencyFilter === 'YELLOW' && !isYellow) return false;
      if (urgencyFilter === 'GREEN' && !isGreen) return false;

      // Search query filter
      if (q) {
        const matchName = c.suspect_name.toLowerCase().includes(q);
        const matchCase = c.case_id.toLowerCase().includes(q);
        const matchStation = (c.police_station || '').toLowerCase().includes(q);
        if (!matchName && !matchCase && !matchStation) return false;
      }
      return true;
    });
  }, [uniqueCustodies, urgencyFilter, searchQuery]);

  const displayedList = showAll ? filteredCustodies : filteredCustodies.slice(0, 4);

  return (
    <Card className="border-border bg-card/60">
      <CardHeader className="pb-3 border-b border-border/60 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/30">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <CardTitle className="text-sm font-bold flex items-center gap-2 flex-wrap">
              <span>Remand &amp; Statutory Default Bail Clock</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-muted text-muted-foreground font-mono">
                Sec 57/167 CrPC • Sec 58/187 BNSS
              </span>
            </CardTitle>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              Strict statutory deadlines: 24h Magistrate production &amp; 60/90-day charge-sheet ceiling
            </p>
          </div>
        </div>

        {/* Interactive Filter Badges in Header */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => {
              sound.playClickSound();
              setUrgencyFilter('RED');
            }}
            className={`px-2 py-0.5 rounded-lg border text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
              urgencyFilter === 'RED'
                ? 'bg-red-500 text-white border-red-400 shadow-sm shadow-red-900/50 scale-105'
                : 'bg-red-500/20 text-red-400 border-red-500/40 hover:bg-red-500/30'
            }`}
            title="Filter to suspects requiring urgent Magistrate production (<24h)"
          >
            <AlertOctagon className="h-3 w-3 mr-0.5" />
            {summary.magistrate_production_due_today} Due Today (&lt;24h)
          </button>

          {summary.chargesheet_due_7_days > 0 && (
            <button
              onClick={() => {
                sound.playClickSound();
                setUrgencyFilter('YELLOW');
              }}
              className={`px-2 py-0.5 rounded-lg border text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                urgencyFilter === 'YELLOW'
                  ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm shadow-amber-900/50 scale-105'
                  : 'bg-amber-500/20 text-amber-400 border-amber-500/40 hover:bg-amber-500/30'
              }`}
              title="Filter to suspects nearing 60/90-day charge-sheet statutory ceiling (<7d)"
            >
              <Scale className="h-3 w-3 mr-0.5" />
              {summary.chargesheet_due_7_days} Charge-Sheet (&lt;7d)
            </button>
          )}

          <button
            onClick={() => {
              sound.playClickSound();
              setUrgencyFilter('GREEN');
            }}
            className={`px-2 py-0.5 rounded-lg border text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
              urgencyFilter === 'GREEN'
                ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-sm shadow-emerald-900/50 scale-105'
                : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40 hover:bg-emerald-500/30'
            }`}
            title="Filter to compliant suspects within safe statutory windows"
          >
            <CheckCircle2 className="h-3 w-3 mr-0.5" />
            {summary.compliant_count} Compliant
          </button>

          <Button
            variant="outline"
            size="sm"
            className="h-7 w-7 p-0 border-border"
            onClick={fetchCustodyData}
            title="Refresh Custody Deadlines"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </CardHeader>

      {/* Filter and Quick Search Toolbar */}
      <div className="px-4 pt-3 pb-1 flex flex-col sm:flex-row items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto text-xs">
          <Filter className="h-3.5 w-3.5 text-muted-foreground mr-0.5 shrink-0" />
          <span className="text-muted-foreground text-[11px] font-bold shrink-0">Filter:</span>
          {(['ALL', 'RED', 'YELLOW', 'GREEN'] as const).map((filterKey) => {
            const label =
              filterKey === 'ALL'
                ? `All (${uniqueCustodies.length})`
                : filterKey === 'RED'
                ? '🚨 Urgent Due Today'
                : filterKey === 'YELLOW'
                ? '⚠️ 7-Day Warning'
                : '✅ Compliant';

            const active = urgencyFilter === filterKey;
            return (
              <button
                key={filterKey}
                onClick={() => {
                  sound.playClickSound();
                  setUrgencyFilter(filterKey);
                }}
                className={`px-2 py-1 rounded-md text-[11px] font-bold transition-all shrink-0 cursor-pointer ${
                  active
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-background/80 border border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search suspect, FIR, or police station..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-7 pl-8 pr-7 text-xs rounded-md border border-border bg-background/80 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-2 text-muted-foreground hover:text-foreground p-0.5"
              title="Clear search"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      <CardContent className="p-4 space-y-3">
        {filteredCustodies.length === 0 ? (
          <div className="py-8 text-center space-y-1.5 rounded-lg border border-dashed border-border/60 bg-muted/10">
            <p className="text-xs font-semibold text-foreground">No suspects match current filter.</p>
            <p className="text-[11px] text-muted-foreground">
              {urgencyFilter !== 'ALL' || searchQuery ? (
                <button
                  onClick={() => {
                    setUrgencyFilter('ALL');
                    setSearchQuery('');
                  }}
                  className="text-primary hover:underline font-bold"
                >
                  Reset all filters to view all active suspects
                </button>
              ) : (
                'No active suspects currently in custody tracking.'
              )}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {displayedList.map((c) => {
              const isRed = c.urgency === 'RED' || c.remand_hours_remaining <= 4;
              const isYellow = !isRed && (c.urgency === 'YELLOW' || c.charge_sheet_days_remaining <= 7);

              const badgeColor = isRed
                ? 'bg-red-500/20 text-red-400 border-red-500/40'
                : isYellow
                ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                : 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40';

              return (
                <div
                  key={`${c.id}-${c.case_id}`}
                  className={`p-3 rounded-lg border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                    isRed
                      ? 'border-red-500/80 bg-red-950/40 animate-pulse shadow-md shadow-red-900/30'
                      : isYellow
                      ? 'border-amber-500/40 bg-amber-950/10'
                      : 'border-border bg-background/50 hover:bg-background/80'
                  }`}
                >
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-xs text-foreground">{c.suspect_name}</span>
                      <span className="font-mono text-[10px] text-primary font-semibold">({c.case_id})</span>
                      <span className="text-[10px] text-muted-foreground">• {c.police_station}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] flex-wrap">
                      <span className={c.remand_hours_remaining <= 4 ? 'text-red-400 font-bold' : 'text-muted-foreground'}>
                        ⏱️ Remand Expiry:{' '}
                        {c.remand_hours_remaining <= 0
                          ? 'EXPIRED'
                          : `${c.remand_hours_remaining.toFixed(1)} hrs left`}
                      </span>
                      <span className="text-muted-foreground">|</span>
                      <span className={c.charge_sheet_days_remaining <= 7 ? 'text-amber-400 font-bold' : 'text-muted-foreground'}>
                        ⚖️ Charge-Sheet:{' '}
                        {c.charge_sheet_days_remaining <= 0
                          ? 'DEFAULT BAIL ELIGIBLE'
                          : `${c.charge_sheet_days_remaining.toFixed(1)} days left`}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => {
                        sound.playClickSound();
                        setSelectedCaseForPreview(c);
                      }}
                      className="px-2 py-1 text-[10px] font-bold rounded border border-indigo-500/50 text-indigo-300 hover:bg-indigo-950/40 transition-colors flex items-center gap-1"
                      title="Preview Case Dossier & Remand Ledger"
                    >
                      <Eye className="h-3 w-3" />
                      <span>Preview</span>
                    </button>
                    <span className={`px-2 py-1 text-[10px] font-bold rounded border uppercase ${badgeColor}`}>
                      {isRed ? 'URGENT: DUE TODAY' : isYellow ? '7-DAY WARNING' : 'COMPLIANT'}
                    </span>
                    {isRed && (
                      <Link
                        to={`/drafting?case=${encodeURIComponent(c.case_id)}&suspect=${encodeURIComponent(c.suspect_name)}`}
                        className="px-2 py-1 text-[10px] font-bold rounded bg-red-600 hover:bg-red-700 text-white transition-colors"
                        title="Draft Remand Application for Judicial Magistrate"
                      >
                        Draft Remand
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Expand / Collapse All Records Toggle */}
        {filteredCustodies.length > 4 && (
          <div className="pt-1 text-center border-t border-border/40">
            <button
              onClick={() => {
                sound.playClickSound();
                setShowAll(!showAll);
              }}
              className="text-xs font-bold text-primary hover:text-primary/80 inline-flex items-center gap-1 transition-colors"
            >
              {showAll ? (
                <>
                  <ChevronUp className="h-3.5 w-3.5" />
                  <span>Show Top 4 Priority Records</span>
                </>
              ) : (
                <>
                  <ChevronDown className="h-3.5 w-3.5" />
                  <span>Show All {filteredCustodies.length} Active Suspects in Custody</span>
                </>
              )}
            </button>
          </div>
        )}
      </CardContent>

      {selectedCaseForPreview && (
        <DocumentPreviewModal
          isOpen={!!selectedCaseForPreview}
          onClose={() => setSelectedCaseForPreview(null)}
          title={`Remand Dossier: ${selectedCaseForPreview.suspect_name}`}
          subtitle={`${selectedCaseForPreview.case_id} • Police Station: ${selectedCaseForPreview.police_station}`}
          caseNumber={selectedCaseForPreview.case_id}
          pdfUrl="/CRIMENEXUS_Executive_Dossier.pdf"
          fileName={`Remand_Dossier_${selectedCaseForPreview.case_id}.pdf`}
          metadata={{
            ioName: 'Inspector Rajesh Varma',
            policeStation: selectedCaseForPreview.police_station,
            suspectName: selectedCaseForPreview.suspect_name,
            crimeType: 'Fugitive Remand Under BNSS Section 187',
            hash: '7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b',
          }}
        />
      )}
    </Card>
  );
}
