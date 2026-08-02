import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hashPassword } from "@/lib/auth";

// Seed endpoint - creates initial data (admin user, universities, services, settings)
export async function POST(request: NextRequest) {
  try {
    const results: any = {};

    // 1. Create admin user if doesn't exist
    const adminEmail = "admin@studynextmalaysia.com";
    const existingAdmin = await db.user.findUnique({ where: { email: adminEmail } });

    if (!existingAdmin) {
      const passwordHash = await hashPassword("Admin@2026");
      const admin = await db.user.create({
        data: {
          email: adminEmail,
          name: "System Administrator",
          passwordHash,
          role: "ADMIN",
          status: "ACTIVE",
          emailVerified: new Date(),
        },
      });
      results.admin = { id: admin.id, email: admin.email, password: "Admin@2026" };
    } else {
      results.admin = "Already exists";
    }

    // 2. Create demo student user
    const studentEmail = "student@demo.com";
    const existingStudent = await db.user.findUnique({ where: { email: studentEmail } });
    if (!existingStudent) {
      const passwordHash = await hashPassword("Student@2026");
      const studentUser = await db.user.create({
        data: {
          email: studentEmail,
          name: "Rahim Ahmed",
          phone: "+8801712345678",
          passwordHash,
          role: "STUDENT",
          status: "ACTIVE",
          emailVerified: new Date(),
        },
      });

      await db.student.create({
        data: {
          userId: studentUser.id,
          firstName: "Rahim",
          lastName: "Ahmed",
          fatherName: "Karim Ahmed",
          motherName: "Salma Begum",
          dateOfBirth: new Date("2002-05-15"),
          gender: "MALE",
          nationality: "Bangladeshi",
          passportNumber: "BR0123456",
          presentAddress: "House 12, Road 5, Dhanmondi",
          city: "Dhaka",
          district: "Dhaka",
          postalCode: "1209",
          sscGpa: 5.0,
          sscYear: 2018,
          sscBoard: "Dhaka",
          sscGroup: "Science",
          hscGpa: 4.8,
          hscYear: 2020,
          hscBoard: "Dhaka",
          hscGroup: "Science",
          ieltsScore: 6.5,
          preferredProgram: "MASTER",
          preferredField: "Computer Science",
          preferredIntake: "Fall 2026",
          budgetRange: "10-15 Lakh BDT",
          fundingSource: "FAMILY",
          stage: "PROFILE_ASSESSED",
        },
      });
      results.demoStudent = { email: studentEmail, password: "Student@2026" };
    } else {
      results.demoStudent = "Already exists";
    }

    // 3. Create Malaysian universities
    const universitiesData = [
      {
        name: "University of Malaya",
        slug: "university-of-malaya",
        description:
          "Malaysia's oldest and most prestigious university, ranked #1 nationally and consistently in the global top 100. Known for its research excellence and comprehensive program offerings across 12 faculties.",
        city: "Kuala Lumpur",
        established: 1905,
        type: "PUBLIC",
        ranking: 1,
        qsRanking: 60,
        totalStudents: 22000,
        internationalStudents: 3500,
        tuitionFrom: 12000,
        tuitionTo: 25000,
        applicationFee: 200,
        minIelts: 6.0,
        minGpa: 3.0,
        isFeatured: true,
        features: JSON.stringify([
          "Top-ranked in Malaysia",
          "Research-intensive",
          "Scholarship available",
          "On-campus hostel",
          "Work-study program",
        ]),
        programsJson: JSON.stringify([
          { name: "Bachelor of Computer Science", level: "BACHELOR", duration: "3 years", tuitionFee: 18000, intake: "September" },
          { name: "Master of Business Administration", level: "MASTER", duration: "1.5 years", tuitionFee: 22000, intake: "March, September" },
          { name: "PhD in Engineering", level: "PHD", duration: "3-4 years", tuitionFee: 25000, intake: "Flexible" },
        ]),
        tagsJson: JSON.stringify(["Research", "Public", "Top-tier", "Kuala Lumpur"]),
      },
      {
        name: "Universiti Teknologi Malaysia (UTM)",
        slug: "universiti-teknologi-malaysia",
        description:
          "Malaysia's premier engineering and technology university, renowned for its industry partnerships and innovative research programs. Strong focus on STEM disciplines.",
        city: "Johor Bahru",
        established: 1904,
        type: "PUBLIC",
        ranking: 2,
        qsRanking: 181,
        totalStudents: 23000,
        internationalStudents: 5000,
        tuitionFrom: 10000,
        tuitionTo: 20000,
        applicationFee: 150,
        minIelts: 5.5,
        minGpa: 2.75,
        isFeatured: true,
        features: JSON.stringify([
          "Engineering excellence",
          "Industry partnerships",
          "Research grants",
          "Modern campus",
          "International exchange",
        ]),
        programsJson: JSON.stringify([
          { name: "Bachelor of Engineering (Civil)", level: "BACHELOR", duration: "4 years", tuitionFee: 15000, intake: "February, September" },
          { name: "Master of Engineering (Mechanical)", level: "MASTER", duration: "2 years", tuitionFee: 18000, intake: "September" },
          { name: "PhD in Computer Science", level: "PHD", duration: "3-5 years", tuitionFee: 20000, intake: "Flexible" },
        ]),
        tagsJson: JSON.stringify(["Engineering", "Technology", "Public", "Johor"]),
      },
      {
        name: "Taylor's University",
        slug: "taylors-university",
        description:
          "Malaysia's leading private university, recognized globally for hospitality, business, and design programs. Modern lakeside campus with world-class facilities.",
        city: "Subang Jaya",
        established: 1969,
        type: "PRIVATE",
        ranking: 1,
        qsRanking: 251,
        totalStudents: 14000,
        internationalStudents: 4000,
        tuitionFrom: 15000,
        tuitionTo: 35000,
        applicationFee: 300,
        minIelts: 6.0,
        minGpa: 2.5,
        isFeatured: true,
        features: JSON.stringify([
          "Top private university",
          "Hospitality #1 in Asia",
          "Industry-ready curriculum",
          "Modern lakeside campus",
          "Global partnerships",
        ]),
        programsJson: JSON.stringify([
          { name: "Bachelor of Hospitality Management", level: "BACHELOR", duration: "3 years", tuitionFee: 28000, intake: "March, August, November" },
          { name: "Master of Business Administration", level: "MASTER", duration: "1 year", tuitionFee: 32000, intake: "Multiple intakes" },
          { name: "Bachelor of Computer Science", level: "BACHELOR", duration: "3 years", tuitionFee: 25000, intake: "March, August" },
        ]),
        tagsJson: JSON.stringify(["Private", "Hospitality", "Business", "Subang Jaya"]),
      },
      {
        name: "Sunway University",
        slug: "sunway-university",
        description:
          "A leading private university with strong international partnerships including Lancaster University and University of Melbourne. Known for business, science, and hospitality programs.",
        city: "Selangor",
        established: 1987,
        type: "PRIVATE",
        ranking: 2,
        qsRanking: 401,
        totalStudents: 13000,
        internationalStudents: 3500,
        tuitionFrom: 14000,
        tuitionTo: 30000,
        applicationFee: 250,
        minIelts: 6.0,
        minGpa: 2.5,
        isFeatured: false,
        features: JSON.stringify([
          "Lancaster University partnership",
          "Twinning programs",
          "Modern campus",
          "Industry connections",
          "Scholarship available",
        ]),
        programsJson: JSON.stringify([
          { name: "BSc (Hons) Business Management", level: "BACHELOR", duration: "3 years", tuitionFee: 22000, intake: "April, August" },
          { name: "MSc Computer Science", level: "MASTER", duration: "1.5 years", tuitionFee: 28000, intake: "August" },
        ]),
        tagsJson: JSON.stringify(["Private", "Business", "Twinning", "Selangor"]),
      },
      {
        name: "Universiti Kebangsaan Malaysia (UKM)",
        slug: "universiti-kebangsaan-malaysia",
        description:
          "The National University of Malaysia, a comprehensive research university with strong programs in medicine, engineering, and social sciences. Notable for Islamic civilization studies.",
        city: "Bangi",
        established: 1970,
        type: "PUBLIC",
        ranking: 3,
        qsRanking: 138,
        totalStudents: 25000,
        internationalStudents: 3000,
        tuitionFrom: 9000,
        tuitionTo: 18000,
        applicationFee: 150,
        minIelts: 5.5,
        minGpa: 3.0,
        isFeatured: false,
        features: JSON.stringify([
          "Research-intensive",
          "Medical school",
          "Affordable tuition",
          "Islamic studies",
          "Government-funded",
        ]),
        programsJson: JSON.stringify([
          { name: "Bachelor of Medicine", level: "BACHELOR", duration: "5 years", tuitionFee: 18000, intake: "September" },
          { name: "Master of Engineering", level: "MASTER", duration: "2 years", tuitionFee: 15000, intake: "September" },
        ]),
        tagsJson: JSON.stringify(["Public", "Medical", "Research", "Bangi"]),
      },
      {
        name: "INTI International University",
        slug: "inti-international-university",
        description:
          "Part of the Laureate International Universities network, offering globally recognized programs with strong industry connections and high employment rates for graduates.",
        city: "Nilai",
        established: 1986,
        type: "PRIVATE",
        ranking: 3,
        qsRanking: 501,
        totalStudents: 16000,
        internationalStudents: 4500,
        tuitionFrom: 12000,
        tuitionTo: 28000,
        applicationFee: 200,
        minIelts: 5.5,
        minGpa: 2.0,
        isFeatured: false,
        features: JSON.stringify([
          "Global network",
          "Industry partnerships",
          "High employability",
          "Modern facilities",
          "Multi-campus",
        ]),
        programsJson: JSON.stringify([
          { name: "Bachelor of Business", level: "BACHELOR", duration: "3 years", tuitionFee: 20000, intake: "January, May, August" },
          { name: "Master of IT", level: "MASTER", duration: "1.5 years", tuitionFee: 25000, intake: "Multiple" },
        ]),
        tagsJson: JSON.stringify(["Private", "Business", "International", "Nilai"]),
      },
    ];

    const existingUniversities = await db.university.count();
    if (existingUniversities === 0) {
      for (const uni of universitiesData) {
        await db.university.create({ data: uni });
      }
      results.universities = `Created ${universitiesData.length} universities`;
    } else {
      results.universities = `Already have ${existingUniversities} universities`;
    }

    // 4. Create services
    const servicesData = [
      {
        name: "Undergraduate Admissions",
        slug: "undergraduate-admissions",
        description:
          "Comprehensive assistance for students aiming to pursue bachelor's degrees in Malaysia. We help you build a strong profile from scratch.",
        icon: "GraduationCap",
        isPopular: true,
        order: 1,
        features: JSON.stringify([
          "University shortlisting based on profile",
          "SOP / Personal Statement writing",
          "Transcript evaluation guidance",
          "Scholarship identification",
          "Visa documentation support",
        ]),
      },
      {
        name: "Master's Programs",
        slug: "masters-programs",
        description:
          "Strategic guidance for graduate admissions across Malaysian public and private universities with research-focused support.",
        icon: "Award",
        order: 2,
        features: JSON.stringify([
          "Program selection counseling",
          "Research proposal guidance",
          "Statement of Purpose",
          "Academic CV preparation",
          "Recommendation letter strategy",
        ]),
      },
      {
        name: "PhD Programs",
        slug: "phd-programs",
        description:
          "End-to-end doctoral program support with research proposal guidance and supervisor matching at top Malaysian research universities.",
        icon: "BookOpen",
        order: 3,
        features: JSON.stringify([
          "Supervisor matching",
          "Research proposal development",
          "Funding & scholarship guidance",
          "Publication strategy",
          "Thesis support",
        ]),
      },
      {
        name: "Visa Assistance",
        slug: "visa-assistance",
        description:
          "Complete Malaysian student visa application support with 96% approval rate and full embassy interview preparation.",
        icon: "Plane",
        isPopular: true,
        order: 4,
        features: JSON.stringify([
          "Visa application filing",
          "Financial document preparation",
          "Mock embassy interviews",
          "EMGS processing",
          "Pre-departure briefing",
        ]),
      },
      {
        name: "Document Preparation",
        slug: "document-preparation",
        description:
          "Professional SOP, CV, and document preparation that meets Malaysian university standards and stands out to admissions committees.",
        icon: "FileText",
        order: 5,
        features: JSON.stringify([
          "Statement of Purpose drafting",
          "Academic CV creation",
          "Reference letters",
          "Application forms",
          "Document authentication",
        ]),
      },
      {
        name: "Scholarship Guidance",
        slug: "scholarship-guidance",
        description:
          "Identify and apply for Malaysian government scholarships (MIS, MTCP) and university-specific merit scholarships.",
        icon: "Trophy",
        order: 6,
        features: JSON.stringify([
          "Scholarship eligibility assessment",
          "MIS (Malaysian International Scholarship)",
          "MTCP scholarship",
          "University merit scholarships",
          "Application support",
        ]),
      },
    ];

    const existingServices = await db.service.count();
    if (existingServices === 0) {
      for (const svc of servicesData) {
        await db.service.create({ data: svc });
      }
      results.services = `Created ${servicesData.length} services`;
    } else {
      results.services = `Already have ${existingServices} services`;
    }

    // 5. Create testimonials
    const testimonialsData = [
      {
        studentName: "Rahim Ahmed",
        university: "University of Malaya",
        program: "Master of Computer Science",
        rating: 5,
        testimonial:
          "Study Next Malaysia helped me secure admission with a partial scholarship at University of Malaya. Their guidance from SOP preparation to visa filing was invaluable. I am now studying at Malaysia's #1 university.",
        isFeatured: true,
        order: 1,
      },
      {
        studentName: "Fatima Khan",
        university: "Taylor's University",
        program: "Bachelor of Hospitality Management",
        rating: 5,
        testimonial:
          "The team at Study Next Malaysia made my dream of studying at Taylor's University a reality. They helped me identify the perfect program and guided me through every step of the application and visa process.",
        isFeatured: true,
        order: 2,
      },
      {
        studentName: "Mohammed Karim",
        university: "UTM",
        program: "PhD in Engineering",
        rating: 5,
        testimonial:
          "As a PhD applicant, I needed specialized guidance. Study Next Malaysia matched me with the perfect supervisor at UTM and helped me secure a research assistantship. Their expertise is unmatched.",
        isFeatured: true,
        order: 3,
      },
    ];

    const existingTestimonials = await db.testimonial.count();
    if (existingTestimonials === 0) {
      for (const t of testimonialsData) {
        await db.testimonial.create({ data: t });
      }
      results.testimonials = `Created ${testimonialsData.length} testimonials`;
    } else {
      results.testimonials = `Already have ${existingTestimonials} testimonials`;
    }

    // 6. Site settings
    const existingSettings = await db.siteSettings.count();
    if (existingSettings === 0) {
      await db.siteSettings.create({
        data: {
          id: "default",
          siteName: "Study Next Malaysia",
          tagline: "Your Gateway to Malaysian Higher Education",
          description:
            "Bangladesh's premium education consultancy for studying in Malaysia. Personalized mentorship, university admissions, and visa assistance.",
          primaryPhone: "+880 1700-000000",
          primaryEmail: "info@studynextmalaysia.com",
          addressLine1: "Level 8, Plot 12, Gulshan Avenue",
          addressLine2: "Gulshan 1",
          city: "Dhaka",
          state: "Dhaka",
          postalCode: "1212",
          country: "Bangladesh",
          workingHours: "Saturday - Thursday: 10:00 AM - 7:00 PM",
          facebookUrl: "https://facebook.com/studynextmalaysia",
          instagramUrl: "https://instagram.com/studynextmalaysia",
          linkedinUrl: "https://linkedin.com/company/studynextmalaysia",
          whatsappNumber: "+8801700000000",
        },
      });
      results.settings = "Created";
    } else {
      results.settings = "Already exists";
    }

    return NextResponse.json({
      success: true,
      message: "Seed completed successfully",
      results,
      credentials: {
        admin: { email: "admin@studynextmalaysia.com", password: "Admin@2026" },
        student: { email: "student@demo.com", password: "Student@2026" },
      },
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    );
  }
}
