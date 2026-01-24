import { BottomNav, TopBar } from "@/components/Navigation";
import React, { useMemo, useState } from "react";

/* =====================================================
   TYPES
===================================================== */

type StaffCategory =
  | "DEAN_COMMITTEE"
  | "STAFF_COORDINATORS"
  | "STUDENT_COORDINATORS"
  | "SPORTS_COORDINATORS";

interface StaffMember {
  id: number;
  name: string;
  role: string;
  category: StaffCategory;
  department?: string;
  phone?: string;
  description?: string;
}

/* =====================================================
   COMPONENT
===================================================== */

const Staff: React.FC = () => {
  const [activeTab, setActiveTab] =
    useState<StaffCategory>("DEAN_COMMITTEE");

  const tabs: { key: StaffCategory; label: string }[] = [
    { key: "DEAN_COMMITTEE", label: "Dean & Committee" },
    { key: "STAFF_COORDINATORS", label: "Staff Coordinators" },
    { key: "STUDENT_COORDINATORS", label: "Student Coordinators" },
    { key: "SPORTS_COORDINATORS", label: "Sports Coordinators" },
  ];

  // Optimized Background Image
  const bgImage = "https://res.cloudinary.com/dp6kjwgui/image/upload/f_auto,q_auto,w_1920/v1768993587/staff-bg_velppx.jpg";

  // RAW DATA - MOVED INSIDE OR USED DIRECTLY TO ENSURE UPDATES
  // I have manually removed the duplicates (Viraj Kale, Ravi Dhale) for you.
  const staffMembers: StaffMember[] = [
    /* ================= DEAN & COMMITTEE ================= */
    {
      id: 1,
      name: "Prof. Dr. R. N. Atole",
      role: "Student Dean",
      category: "DEAN_COMMITTEE",
    },
    {
      id: 2,
      name: "Prof. R. K. Nale",
      role: "Coordinator",
      category: "DEAN_COMMITTEE",
    },
    {
      id: 3,
      name: "Prof. A. H. Pawar",
      role: "Co-Coordinator",
      category: "DEAN_COMMITTEE",
    },
    {
      id: 4,
      name: "Prof. U. K. Shirke",
      role: "Co-Coordinator",
      category: "DEAN_COMMITTEE",
    },
    // --- NEW ENTRY (PROF. BARGE) ---
    {
      id: 999, // Using a distinct ID to ensure it renders
      name: "Prof. N. G. Barge",
      role: "Co-Coordinator",
      category: "DEAN_COMMITTEE",
    },
{
      id: 5,
      name: "Prof. Dr. S. M. Mukane",
      role: "Discipline Committee",
      category: "DEAN_COMMITTEE",
    },
    {
      id: 6,
      name: "Prof. Dr. S. S. Patil",
      role: "Discipline Committee",
      category: "DEAN_COMMITTEE",
    },
    {
      id: 7,
      name: "Prof. H. A. Phadtare",
      role: "Discipline Committee",
      category: "DEAN_COMMITTEE",
    },
    {
      id: 8,
      name: "Prof. Dr. J. S. Gawade",
      role: "Discipline Committee",
      category: "DEAN_COMMITTEE",
    },
    {
      id: 9,
      name: "Prof. Dr. S. H. Kadhne",
      role: "Discipline Committee",
      category: "DEAN_COMMITTEE",
    },
    {
      id: 10,
      name: "Prof. Dr. N. B. Dhaygude",
      role: "Discipline Committee",
      category: "DEAN_COMMITTEE",
    },
    {
      id: 11,
      name: "Prof. Dr. R. K. Patil",
      role: "Discipline Committee",
      category: "DEAN_COMMITTEE",
    },
    {
      id: 12,
      name: "Prof. Dr. S. D. Ingle",
      role: "Discipline Committee",
      category: "DEAN_COMMITTEE",
    },
    {
      id: 13,
      name: "Prof. V. D. Mhaske",
      role: "Discipline Committee",
      category: "DEAN_COMMITTEE",
    },
    {
      id: 14,
      name: "Prof. S. D. Mangate",
      role: "Discipline Committee",
      category: "DEAN_COMMITTEE",
    },
    {
      id: 15,
      name: "Prof. V. G. Jagtap",
      role: "Discipline Committee",
      category: "DEAN_COMMITTEE",
    },
    {
      id: 16,
      name: "Prof. I. H. Patel",
      role: "Discipline Committee",
      category: "DEAN_COMMITTEE",
    },

    /* ================= STAFF COORDINATORS ================= */
    {
      id: 101,
      name: "Prof. Umesh S. Jagtap",
      role: "Staff Coordinator",
      category: "STAFF_COORDINATORS",
      phone: "9890639721",
    },
    {
      id: 102,
      name: "Prof. Rajesh K. Nale",
      role: "Staff Coordinator",
      category: "STAFF_COORDINATORS",
      phone: "8605274969",
    },

    /* ================= STUDENT COORDINATORS ================= */
    {
      id: 201,
      name: "Akash Jagdale",
      role: "Student Coordinator",
      category: "STUDENT_COORDINATORS",
      department: "B.E. IT",
      phone: "8767622962",
    },
    {
      id: 202,
      name: "Kartik Mane",
      role: "Student Coordinator",
      category: "STUDENT_COORDINATORS",
      department: "B.E. IT",
      phone: "9322773998",
    },
    {
      id: 203,
      name: "Sahiket Ghule",
      role: "Student Coordinator",
      category: "STUDENT_COORDINATORS",
      department: "B.E. IT",
      phone: "8010421463",
    },
    {
      id: 204,
      name: "Saurabh Shivankar",
      role: "Student Coordinator",
      category: "STUDENT_COORDINATORS",
      department: "B.E. Comp",
      phone: "9589081922",
    },
    {
      id: 205,
      name: "Sudesh Mukane",
      role: "Student Coordinator",
      category: "STUDENT_COORDINATORS",
      department: "T.E. Mech",
      phone: "9322083500",
    },
    {
      id: 206,
      name: "Sahil Londhe",
      role: "Student Coordinator",
      category: "STUDENT_COORDINATORS",
      department: "T.E. IT",
      phone: "8421953951",
    },
    {
      id: 207,
      name: "Deepraj Ghorpade",
      role: "Student Coordinator",
      category: "STUDENT_COORDINATORS",
      department: "T.E. Comp",
      phone: "9423691818",
    },
    {
      id: 208,
      name: "Viraj Kale",
      role: "Student Coordinator",
      category: "STUDENT_COORDINATORS",
      department: "B.E. IT",
      phone: "9075300540",
    },

    /* ================= SPORTS-WISE COORDINATORS ================= */
    // Cricket
    {
      id: 301,
      name: "Prof. Dr. N. A. Doshi",
      role: "Cricket Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Cricket",
    },
    {
      id: 302,
      name: "Prof. R. J. Jagtap ",
      role: "Cricket Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Cricket",
    },
    {
      id: 303,
      name: "Prof. S. L. Shinde ",
      role: "Cricket Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Cricket",
    },
    {
      id: 304,
      name: "Prof. R.Y.Taware ",
      role: "Cricket Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Cricket",
    },
    {
      id: 305,
      name: "Mr. Abhi Deokate ",
      role: "Cricket Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Cricket",
    },
    {
      id: 306,
      name: "Mr. Amol Deokate",
      role: "Cricket Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Cricket",
    },
    {
      id: 307,
      name: "Mr. Ravi Dhale",
      role: "Cricket Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Cricket",
    },
    // ID 308 (Ravi Dhale duplicate) removed
    {
      id: 309,
      name: "Prof. Rupali Dadaso Burungale",
      role: "Cricket Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Cricket",
    },
    // Volleyball
    {
      id: 310,
      name: "Prof. S. S. Gadekar",
      role: "Volleyball Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Volleyball",
    },
    {
      id: 311,
      name: "Prof. Mrs Baravkar Nilam Kunal",
      role: "Volleyball Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Volleyball",
    },
    {
      id: 312,
      name: "Prof. P.T. Kutwal",
      role: "Volleyball Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Volleyball",
    },
    {
      id: 313,
      name: "Prof. V. B. Pawar",
      role: "Volleyball Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Volleyball",
    },
    {
      id: 314,
      name: "Prof. G. B. Chavan",
      role: "Volleyball Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Volleyball",
    },
    // Throwball
    {
      id: 315,
      name: "Prof. S. S. Nigade-Jadhav",
      role: "Throwball Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Throwball",
    },
    {
      id: 316,
      name: "Prof. Kamini Nitin Taware",
      role: "Throwball Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Throwball",
    },
    {
      id: 317,
      name: "Prof. Chandgude Pooja Rohidas",
      role: "Throwball Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Throwball",
    },
    // Basketball
    {
      id: 318,
      name: "Prof. Chandgude Pooja Rohidas",
      role: "Basketball Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Basketball",
    },
    // ID 319 (Chandgude duplicate) removed
    // Football
    {
      id: 320,
      name: "Prof. J.Y. Pawar ",
      role: "Football Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Football",
    },
    {
      id: 321,
      name: "Prof. S. P. Shinde",
      role: "Football Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Football",
    },
    // Carrom
    {
      id: 322,
      name: "Prof. S. A. Dabhade",
      role: "Carrom Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Carrom",
    },
    {
      id: 323,
      name: "Prof. R. A. Mule",
      role: "Carrom Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Carrom",
    },
    {
      id: 324,
      name: "Prof. D. N.Pansande",
      role: "Carrom Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Carrom",
    },
    {
      id: 325,
      name: "Prof.A.M.Bhunje",
      role: "Carrom Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Carrom",
    },
    {
      id: 326,
      name: "Prof. Salunke Nilam Ajit",
      role: "Carrom Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Carrom",
    },
    // Chess
    {
      id: 327,
      name: "Prof. R. K. Taware",
      role: "Chess Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Chess",
    },
    {
      id: 328,
      name: "Prof. P. N. Kate-Deshmukh",
      role: "Chess Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Chess",
    },
    {
      id: 329,
      name: "Prof. Gophane Tejasvini Pruthviraj",
      role: "Chess Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Chess",
    },
    {
      id: 330,
      name: "Prof. S. D. Thorat",
      role: "Chess Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Chess",
    },
    {
      id: 331,
      name: "Prof. J. H. Pawar",
      role: "Chess Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Chess",
    },
    // Badminton
    {
      id: 332,
      name: "Prof. Kshitija Kundlik Shirke",
      role: "Badminton Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Badminton",
    },
    {
      id: 333,
      name: "Prof. D. B. Raut",
      role: "Badminton Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Badminton",
    },
    {
      id: 334,
      name: "Prof. P. N. Kadam",
      role: "Badminton Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Badminton",
    },
    {
      id: 335,
      name: "Prof. R. V. Chatse ",
      role: "Badminton Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Badminton",
    },
    {
      id: 336,
      name: "Prof. S.N.Yadav",
      role: "Badminton Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Badminton",
    },
    // Kho-Kho
    {
      id: 337,
      name: "Prof. R. R. Dhaygude",
      role: "Kho-Kho Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Kho-Kho",
    },
    {
      id: 338,
      name: "Prof. N. G. Barge",
      role: "Kho-Kho Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Kho-Kho",
    },
    {
      id: 339,
      name: "Prof. S G Gholap",
      role: "Kho-Kho Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Kho-Kho",
    },
    {
      id: 340,
      name: "Prof. R. M. Narute",
      role: "Kho-Kho Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Kho-Kho",
    },
    {
      id: 341,
      name: "Prof. Deokate Vasudha Balaso",
      role: "Kho-Kho Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Kho-Kho",
    },
    {
      id: 342,
      name: "Prof. Kate Kavita Sanjay",
      role: "Kho-Kho Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Kho-Kho",
    },
    // Tug of War
    {
      id: 343,
      name: "Prof. S. G. Gaikwad",
      role: "Tug of War Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Tug of War",
    },
    {
      id: 344,
      name: "Prof. R. D. Taware",
      role: "Tug of War Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Tug of War",
    },
    {
      id: 345,
      name: "Komal Yogesh Khomane",
      role: "Tug of War Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Tug of War",
    },
    // Kabaddi
    {
      id: 346,
      name: "Prof. K.G. Jagtap ",
      role: "Kabaddi Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Kabaddi",
    },
    {
      id: 347,
      name: "Prof. R. B. Revade",
      role: "Kabaddi Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Kabaddi",
    },
    // Table Tennis
    {
      id: 348,
      name: "Prof. D. N. Pansande ",
      role: "Table Tennis Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Table Tennis",
    },
    {
      id: 349,
      name: "Prof. M. R. Buchade",
      role: "Table Tennis Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Table Tennis",
    },
    // Innogreassion & Stage
    {
      id: 350,
      name: "Prof. Dr.S.S.Bobade ",
      role: "Innogreassion & Stage Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Innogreassion & Stage",
    },
    {
      id: 351,
      name: "Prof. A.A.Khade",
      role: "Innogreassion & Stage Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Innogreassion & Stage",
    },
    {
      id: 352,
      name: "Prof. S.A.Dhabhade",
      role: "Innogreassion & Stage Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Innogreassion & Stage",
    },
    {
      id: 353,
      name: "Prof. B.S Kamble",
      role: "Innogreassion & Stage Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Innogreassion & Stage",
    },
    // Invitation & Prize Distribution
    {
      id: 354,
      name: "Prof. Dr. S.S.Mokashi ",
      role: "Invitation & Prize Distribution Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Invitation & Prize Distribution",
    },
    {
      id: 355,
      name: "Prof. S. R. Jagtap",
      role: "Invitation & Prize Distribution Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Invitation & Prize Distribution",
    },
    {
      id: 356,
      name: "Mr. S.P.Kadam",
      role: "Invitation & Prize Distribution Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Invitation & Prize Distribution",
    },
    {
      id: 357,
      name: "Mr. S.A.Taware",
      role: "Invitation & Prize Distribution Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Invitation & Prize Distribution",
    },
    // Certificate & Printing
    {
      id: 358,
      name: "Prof. B.N.Bendre",
      role: "Certificate & Printing Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Certificate & Printing",
    },
    {
      id: 359,
      name: "Prof. J.P.Yadav",
      role: "Certificate & Printing Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Certificate & Printing",
    },
    {
      id: 360,
      name: "Mr. M.N.Taware",
      role: "Certificate & Printing Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Certificate & Printing",
    },
    // Sponsorship
    {
      id: 361,
      name: "Prof. J.H.Shaikh",
      role: "Tug of War Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Tug of War",
    },
    {
      id: 362,
      name: "Prof. Dr. N.B.Dhaigude",
      role: "Tug of War Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Tug of War",
    },
    {
      id: 363,
      name: "Prof. Dr. S.H.Kadhane ",
      role: "Tug of War Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Tug of War",
    },
    {
      id: 364,
      name: "Prof. Dr. N.D.Doshi",
      role: "Tug of War Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Tug of War",
    },
    // Trophy
    {
      id: 365,
      name: "Prof. Dr. G.K. Kate",
      role: "Trophy Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Trophy",
    },
    {
      id: 366,
      name: "Prof. S.D.Kale",
      role: "Trophy Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Trophy",
    },
    {
      id: 367,
      name: "Mr. Sachin Mane",
      role: "Trophy Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "Trophy",
    },
    // Finance
    {
      id: 368,
      name: "Mr. R.B.Phalke ",
      role: "TFinance Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "TFinance",
    },
    {
      id: 369,
      name: "Mr. Abhi Deokate",
      role: "TFinance Coordinator",
      category: "SPORTS_COORDINATORS",
      department: "TFinance",
    },
  ];

  // OPTIMIZATION: Memoize filtering (NO normalization needed now)
  const filteredStaff = useMemo(() => {
    return staffMembers.filter((s) => s.category === activeTab);
  }, [staffMembers, activeTab]);

  return (
    <div className="relative min-h-screen pb-16 overflow-x-hidden">
      <TopBar title="Staff & Coordinators" backTo="/" />

      <div
        className="
          fixed inset-0 -z-10
          bg-cover bg-center
          md:fixed
          sm:absolute
        "
        style={{ backgroundImage: `url('${bgImage}')` }}
      />
      {/* MOBILE OVERLAY */}
      <div className="fixed inset-0 -z-10 bg-black/10" />

      <div className="max-w-7xl mx-auto px-4 pt-10 mt-24">
        {/* Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 mb-10 justify-items-center">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-3 rounded-xl font-medium transition ${
                activeTab === tab.key
                  ? "bg-blue-600 text-white shadow"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStaff.map((staff) => (
            <div
              key={staff.id}
              className="bg-white rounded-xl shadow p-6 text-center"
            >
              <h3 className="text-lg font-bold">{staff.name}</h3>
              <p className="text-blue-600">{staff.role}</p>

              {staff.department && (
                <p className="text-sm text-gray-500 mt-1">
                  {staff.department}
                </p>
              )}

              {staff.phone && (
                <p className="text-sm mt-2">
                  📞 {staff.phone}
                </p>
              )}
            </div>
          ))}
        </div>

        {filteredStaff.length === 0 && (
          <p className="text-center text-gray-500 mt-12">
            No entries found.
          </p>
        )}
      </div>

      <BottomNav />
    </div>
  );
};

export default Staff;