import { BottomNav, TopBar } from "@/components/Navigation";
import { FileText, AlertCircle } from "lucide-react";

export default function Rules() {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <TopBar title="Rules & Regs" backTo="/" />

      <main className="max-w-screen mx-auto">
        <div className="flex justify-center">
          {/* PARCHMENT CONTAINER */}
          <div
            className="
              relative
              max-w-[900px]
              w-full
              px-4 py-16
              md:px-20 md:py-24
              space-y-8
              rounded-3xl
              shadow-2xl
              bg-[radial-gradient(circle_at_center,#E8C08D_0%,#BC8A52_45%,#6B4423_75%,#3D2616_100%)]
              before:absolute before:inset-0 before:rounded-3xl
              before:shadow-[inset_0_0_80px_rgba(0,0,0,0.35)]
              before:content-['']
            "
          >
            {/* WARNING BOX */}
            <div className="relative z-10 bg-yellow-100/80 backdrop-blur-sm p-4 rounded-2xl border border-yellow-300 flex gap-3 items-start">
              <AlertCircle className="w-6 h-6 text-yellow-800 shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-900 font-bold">
                Fair play is mandatory! Disrespect towards referees will lead to
                immediate disqualification.
              </p>
            </div>

            {/* RULE SECTIONS */}
            {[
              {
                title: "General Rules",
                items: [
                  "Participation is allowed only for admitted students of the SVPM COE",
                  "Students must maintain discipline on the field and in the campus",
                  "College identity cards are compulsory",
                  "Participants must take part only in the events assigned to them",
                  "All sports events will be conducted under the supervision of appointed Sports Coordinators",
                  "Instructions given by coordinators, referees, and volunteers must be followed at all times",
                  "Any form of misbehaviour, misconduct, or indiscipline will lead to immediate disqualification",
                  "Use of unfair means is strictly prohibited",
                  "Decisions taken by the Sports Committee and referees will be final and binding",
                  "Medical assistance will be available (First Aid and Ambulance)",
                  "All team and individual registrations should be submitted through the HOD and class coordinator",
                  "Audio system decibel limit (55–60 decibel)",
                  "If above rules are not followed by the teams, they will be disqualified",
                ],
              },
              {
                title: "Scoring",
                items: [
                  "Win = 2 Points",
                  "Loss = Knockout",
                  "Walkover = 2 Points",
                ],
              },
            ].map((section, idx) => (
              <div
                key={idx}
                className="
                  relative z-10
                  bg-white/60 backdrop-blur-sm
                  p-6 rounded-3xl
                  border border-[#6B4423]/30
                "
              >
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="w-5 h-5 text-[#3D2616]" />
                  <h3 className="text-xl font-display uppercase tracking-wider text-[#3D2616]">
                    {section.title}
                  </h3>
                </div>

                <ul className="space-y-3">
                  {section.items.map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm font-medium text-[#3b2f2f]"
                    >
                      <span className="font-black text-[#6B4423]">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
