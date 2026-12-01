import { useEffect, useState } from 'react';
import { CollectionsView } from './components/CollectionsView';
import { ConfiguratorModal } from './components/ConfiguratorModal';
import { ContactView } from './components/ContactView';
import { DossierDrawer } from './components/DossierDrawer';
import { EditorialModal, type EditorialModalMode } from './components/EditorialModal';
import { Footer, type FooterTopic } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import type {
  CommissionSubmission,
  PageRoute,
  SavedSpecification,
  SofaModel,
  SwatchOption,
  SwatchTrunkOrder,
} from './types/rksofa';

const STORAGE_KEYS = {
  specs: 'rksofa_saved_specs_v2',
  commissions: 'rksofa_commissions_v2',
  trunks: 'rksofa_trunks_v2',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);
  const [consultPrefill, setConsultPrefill] = useState<string>('');

  // Modal & Drawer states
  const [configuratorTarget, setConfiguratorTarget] = useState<{
    sofa: SofaModel;
    swatch?: SwatchOption;
  } | null>(null);
  const [dossierOpen, setDossierOpen] = useState(false);
  const [editorialMode, setEditorialMode] = useState<EditorialModalMode>(null);

  // Persisted Client Dossier State
  const [savedSpecs, setSavedSpecs] = useState<SavedSpecification[]>(() =>
    readStorage<SavedSpecification[]>(STORAGE_KEYS.specs, [])
  );
  const [commissions, setCommissions] = useState<CommissionSubmission[]>(() =>
    readStorage<CommissionSubmission[]>(STORAGE_KEYS.commissions, [])
  );
  const [trunkOrders, setTrunkOrders] = useState<SwatchTrunkOrder[]>(() =>
    readStorage<SwatchTrunkOrder[]>(STORAGE_KEYS.trunks, [])
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.specs, JSON.stringify(savedSpecs));
    } catch {
      // ignore storage quota errors
    }
  }, [savedSpecs]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.commissions,
        JSON.stringify(commissions)
      );
    } catch {
      // ignore storage quota errors
    }
  }, [commissions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.trunks, JSON.stringify(trunkOrders));
    } catch {
      // ignore storage quota errors
    }
  }, [trunkOrders]);

  // Handle scrolling to targeted sections across view transitions
  useEffect(() => {
    if (pendingSectionId) {
      const timer = setTimeout(() => {
        const el = document.getElementById(pendingSectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setPendingSectionId(null);
      }, 80);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route, pendingSectionId]);

  const handleNavigate = (nextRoute: PageRoute, sectionId?: string) => {
    setRoute(nextRoute);
    if (sectionId) {
      setPendingSectionId(sectionId);
    } else if (nextRoute === 'bespoke-customisation') {
      setPendingSectionId('bespoke-atelier');
    } else if (nextRoute === 'atelier-craft') {
      setPendingSectionId('atelier-craft');
    } else {
      setPendingSectionId(null);
    }
  };

  const handleOpenConfigurator = (sofa: SofaModel, swatch?: SwatchOption) => {
    setConfiguratorTarget({ sofa, swatch });
  };

  const handleSaveSpec = (spec: SavedSpecification) => {
    setSavedSpecs((prev) => [spec, ...prev]);
  };

  const handleRemoveSpec = (id: string) => {
    setSavedSpecs((prev) => prev.filter((s) => s.id !== id));
  };

  const handleProceedToConsult = (prefillText: string) => {
    setConfiguratorTarget(null);
    setDossierOpen(false);
    setConsultPrefill(prefillText);
    handleNavigate('contact', 'commission-form');
  };

  const handleOpenFooterTopic = (topic: FooterTopic) => {
    setEditorialMode({ type: topic });
  };

  const showHome =
    route === 'home' ||
    route === 'bespoke-customisation' ||
    route === 'atelier-craft';

  const dossierCount =
    savedSpecs.length + commissions.length + trunkOrders.length;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeRoute={route}
        onNavigate={handleNavigate}
        onOpenDossier={() => setDossierOpen(true)}
        dossierCount={dossierCount}
      />

      <main className="w-full pt-20 flex-1 bg-surface">
        {showHome && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenConfigurator={handleOpenConfigurator}
            onOpenEditorialModal={setEditorialMode}
          />
        )}
        {route === 'collections' && (
          <CollectionsView
            onOpenConfigurator={handleOpenConfigurator}
            onOpenEditorialModal={setEditorialMode}
            onRecordTrunkOrder={(order) =>
              setTrunkOrders((prev) => [order, ...prev])
            }
          />
        )}
        {route === 'contact' && (
          <ContactView
            initialPrefillNotes={consultPrefill}
            onRecordCommission={(c) =>
              setCommissions((prev) => [c, ...prev])
            }
            onRecordTrunkOrder={(order) =>
              setTrunkOrders((prev) => [order, ...prev])
            }
          />
        )}
      </main>

      <Footer onOpenTopic={handleOpenFooterTopic} />

      <ConfiguratorModal
        sofa={configuratorTarget?.sofa ?? null}
        initialSwatch={configuratorTarget?.swatch}
        onClose={() => setConfiguratorTarget(null)}
        onSaveSpec={handleSaveSpec}
        onProceedToConsult={handleProceedToConsult}
      />

      <DossierDrawer
        open={dossierOpen}
        onClose={() => setDossierOpen(false)}
        savedSpecs={savedSpecs}
        commissions={commissions}
        trunkOrders={trunkOrders}
        onRemoveSpec={handleRemoveSpec}
        onConsultWithSpec={(spec) =>
          handleProceedToConsult(
            `Custom Inquiry for saved ${spec.sofaName} (${spec.sofaCode}): ${spec.lengthCm}cm × ${spec.depthCm}cm, ${spec.swatchName}, ${spec.firmness}, ${spec.plinth} plinth (Est. ₹${spec.estimatedPriceInr.toLocaleString('en-IN')}).`
          )
        }
      />

      <EditorialModal
        mode={editorialMode}
        onClose={() => setEditorialMode(null)}
        onGoToContact={() => handleNavigate('contact', 'commission-form')}
      />
    </div>
  );
}
