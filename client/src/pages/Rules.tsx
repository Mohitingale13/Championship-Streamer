import { BottomNav, TopBar } from "@/components/Navigation";
import { FileText, AlertCircle } from "lucide-react";

export default function Rules() {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <TopBar title="Rules & Regs" backTo="/" />
      
      <main className="max-w-md mx-auto p-4 space-y-4">
        <div className="bg-yellow-100 p-4 rounded-2xl border border-yellow-200 flex gap-3 items-start">
          <AlertCircle className="w-6 h-6 text-yellow-700 shrink-0 mt-0.5" />
          <p className="text-sm text-yellow-900 font-bold">
            Fair play is mandatory! Disrespect towards referees will lead to immediate disqualification.
          </p>
        </div>

        {[
          {
            title: "General Rules",
            items: [
              "Carry your college ID card at all times.",
              "Reporting time is 30 mins before match start.",
              "Referees decision is final and binding.",
              "Proper sports attire is compulsory."
            ]
          },
          {
            title: "Cricket Specific",
            items: [
              "Box cricket rules apply.",
              "6 overs per innings.",
              "One bowler max 2 overs.",
              "Direct hit on net is OUT."
            ]
          },
          {
            title: "Scoring",
            items: [
              "Win = 2 Points",
              "Draw = 1 Point each",
              "Loss = 0 Points",
              "Walkover = 2 Points + NRR advantage"
            ]
          }
        ].map((section, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-display uppercase tracking-wider text-primary">
                {section.title}
              </h3>
            </div>
            <ul className="space-y-3">
              {section.items.map((item, i) => (
                <li key={i} className="flex gap-3 text-sm font-medium text-slate-600">
                  <span className="text-secondary font-black">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </main>

      <BottomNav />
    </div>
  );
}
