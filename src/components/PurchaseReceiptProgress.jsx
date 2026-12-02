import React from 'react';
import {purchaseReceiptProgress} from '../utils/purchaseHistoryView.js';
export default function PurchaseReceiptProgress({lines,status}){
 const progress=purchaseReceiptProgress(lines);
 if(!progress||!['approved','partial','received'].includes(status))return null;
 return <div className="admin-video05-receipt-progress">
  <div><span>მიღებულია {progress.received} / {progress.ordered} ერთეული</span><strong>{progress.percent.toFixed(2)}%</strong></div>
  <div className="admin-video05-receipt-track" aria-hidden="true"><span style={{width:progress.percent+'%'}}/></div>
  <p>მისაღები: {progress.remaining} ერთეული</p>
 </div>;
}
