import React from 'react';
import {supplierPaymentProgress} from '../utils/supplierPaymentVisual.js';
export default function SupplierPaymentProgress({snapshot}){
 const progress=supplierPaymentProgress(snapshot);
 if(!progress)return <p className="admin-video05-payment-zero text-xs">მიღებული ღირებულება ნულოვანია — პროცენტული შეფარდება არ გამოიყენება.</p>;
 return <div className="admin-video05-payment-progress">
   <div className="admin-video05-payment-labels"><span>გადახდილია: {progress.paidPercent.toFixed(2)}%</span><span>დარჩენილია: {progress.remainingPercent.toFixed(2)}%</span></div>
   <div className="admin-video05-payment-track" aria-hidden="true"><span style={{width:progress.paidPercent+'%'}}/></div>
   <p className="text-xs">პროპორცია მიღებულ ღირებულებასთან · თანხები ზუსტადაა მოცემული ზემოთ.</p>
 </div>;
}
