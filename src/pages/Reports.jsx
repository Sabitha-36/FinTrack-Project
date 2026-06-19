import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { jsPDF } from 'jspdf';
import { Download, FileText } from 'lucide-react';

export default function Reports() {
  const { incomes, expenses, totalIncome, totalExpense, balance } = useFinance();

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFont("Helvetica", "bold");
    doc.text("FINTRACK PERSONAL FINANCE REPORT", 14, 20);
    
    doc.setFontSize(10);
    doc.setFont("Helvetica", "normal");
    doc.text(`Generated On: ${new Date().toLocaleString()}`, 14, 28);
    doc.line(14, 32, 196, 32);

    doc.text(`Total Income Added: $${totalIncome}`, 14, 45);
    doc.text(`Total Expenses Logged: $${totalExpense}`, 14, 52);
    doc.text(`Current Available Balance: $${balance}`, 14, 59);
    doc.line(14, 68, 196, 68);

    doc.text("Recent Activity (Last 10 Items):", 14, 76);
    let currentY = 86;
    
    expenses.slice(0, 10).forEach((item) => {
      if (currentY > 270) { doc.addPage(); currentY = 20; }
      doc.text(`- Spent $${item.amount} on "${item.title}" (${item.category}) on ${item.date}`, 16, currentY);
      currentY += 8;
    });

    doc.save(`FinTrack_Finance_Report.pdf`);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-center space-y-6">
      <div className="mx-auto w-16 h-16 bg-indigo-50 dark:bg-indigo-950/40 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
        <FileText className="w-8 h-8" />
      </div>
      <div>
        <h2 className="text-2xl font-bold">Statements & Reports</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Download a clean summary of your data saved in this app to a shareable PDF document.</p>
      </div>

      <div className="border border-slate-100 dark:border-slate-800 rounded-xl p-4 text-left divide-y divide-slate-100 dark:divide-slate-800 text-sm">
        <div className="py-2.5 flex justify-between"><span>Income Items</span><strong>{incomes.length} saved</strong></div>
        <div className="py-2.5 flex justify-between"><span>Expense Items</span><strong>{expenses.length} saved</strong></div>
        <div className="py-2.5 flex justify-between"><span>Ending Balance</span><strong className="text-indigo-500">${balance}</strong></div>
      </div>

      <button onClick={handleExportPDF} className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-xs">
        <Download className="w-4 h-4"/> Download My Report (PDF)
      </button>
    </div>
  );
}