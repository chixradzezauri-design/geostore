import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import RootErrorBoundary from './components/RootErrorBoundary.jsx'
import {installBrowserDiagnostics} from './utils/systemMonitor.js'
import {registerOfflineWorker} from './utils/registerOfflineWorker.js'
import './index.css'
// Exact legacy tail extracted in its original stylesheet position.
import './responsiveCompatibility.css'
import './adminCssSlotStart.css'
import './adminDashboard.css'
import './adminDashboardSections.css'
import './adminDashboardModals.css'
import './adminDashboardPolish.css'
import './adminCssSlotEnd.css'
// Incremental GEOSTORE Design System 2.0 refinements, ordered after legacy styles.
import './designSystemV2.css'
// Video-audited compact phone admin layout after all legacy visual layers.
import './videoAuditMobileAdmin.css'
import './storefrontVideoRedesign.css'
import './chromaTokens.css'
import './chromaHeader.css'
import './chromaHero.css'
import './chromaFlash.css'
import './chromaCatalogue.css'
import './chromaProducts.css'
import './chromaDetail.css'
import './chromaCheckout.css'
import './chromaAccount.css'
import './chromaDecorations.css'
import './chromaFooter.css'
import './chromaMobile.css'
import './chromaWide.css'
import './chromaVisualPolish.css'
import './shoppingDiscovery.css'
import './shoppingFast.css'
import './luxury3dFoundation.css'
import './luxury3dProducts.css'
import './luxury3dCheckout.css'
import './luxury3dDetail.css'
import './luxury3dAccount.css'
import './luxury3dResponsive.css'
import './ultra3dFoundation.css'
import './ultra3dHeaderHero.css'
import './ultra3dCategories.css'
import './ultra3dProducts.css'
import './ultra3dDetail.css'
import './ultra3dCheckout.css'
import './ultra3dAccount.css'
import './ultra3dNavigation.css'
import './ultra3dAssistance.css'

const disposeDiagnostics = installBrowserDiagnostics(window)
if (import.meta.hot) import.meta.hot.dispose(disposeDiagnostics)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RootErrorBoundary><App /></RootErrorBoundary>
  </React.StrictMode>,
)

// Start after initial load; no development registration or forced reload.
if (import.meta.env.PROD) {
  const register = () => { void registerOfflineWorker({production:true}) }
  if (document.readyState === 'complete') register()
  else window.addEventListener('load', register, {once:true})
}
