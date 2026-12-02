// Presentation only: accept verified nonnegative integer tetri strings and use exact integer arithmetic.
const decimal=v=>typeof v==='string'&&/^(0|[1-9]\d{0,127})$/.test(v);
export function supplierPaymentProgress(snapshot){
 if(!snapshot||!['received_tetri','paid_tetri','balance_tetri'].every(k=>decimal(snapshot[k])))return null;
 const received=BigInt(snapshot.received_tetri),paid=BigInt(snapshot.paid_tetri),balance=BigInt(snapshot.balance_tetri);
 if(paid+balance!==received||received===0n)return null;
 const paidBasisPoints=Number(paid*10000n/received);
 return {paidPercent:paidBasisPoints/100,remainingPercent:(10000-paidBasisPoints)/100};
}
export function paymentAmountInput(tetri){
 if(!decimal(tetri)||BigInt(tetri)===0n||BigInt(tetri)>5000000000000000000n)return '';
 const n=BigInt(tetri);
 return (n/100n).toString()+'.'+(n%100n).toString().padStart(2,'0');
}
