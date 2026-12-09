const HOME_FAQS = [
  {
    question: '1. What is Rajasthan Vacancy (rajasthanvacancy.online)?',
    answer:
      'Rajasthan Vacancy (https://rajasthanvacancy.online/) is an educational recruitment information portal providing fast updates on Rajasthan Latest Jobs, Admit Cards, Exam Results, Answer Keys, Official Syllabus, Admissions, and State Sarkari Yojana.',
  },
  {
    question: '2. Which Rajasthan boards and departments are covered here?',
    answer:
      'We publish verified notifications from RPSC Ajmer, RSSB Jaipur, Rajasthan Police, Rajasthan High Court Jodhpur, RBSE / REET, Education Department, RVUNL / Medical & Energy, and relevant Central / Railway vacancies.',
  },
  {
    question: '3. How can I apply online or download my admit card from a post?',
    answer:
      'Click any notification link on the home page to open its full broadsheet post, then scroll to the "SOME USEFUL IMPORTANT LINKS" yellow table for direct Apply Online, Official Notification PDF, and Official Website links.',
  },
  {
    question: '4. Is there any charge to use the Photo Resizer or Age Calculator?',
    answer:
      'No. All portal tools including the Photo & Signature Resizer and Recruitment Age Calculator run 100% free inside your browser without uploading your personal images to any server.',
  },
  {
    question: '5. Are updates verified against official government websites?',
    answer:
      'Yes, all dates, fees, and eligibility details are compiled from official notices. Candidates are always advised to verify final instructions on the respective official board portal before submitting forms.',
  },
];

export function HomeFaqSection() {
  return (
    <section
      aria-labelledby="home-faq-heading"
      className="max-w-[1400px] mx-auto px-2 sm:px-4 pb-6"
    >
      <div className="bg-white border-2 border-[#D2691E]">
        <div className="bg-[#AB183D] text-white px-4 py-2.5 text-center">
          <h2 id="home-faq-heading" className="font-display text-base sm:text-xl font-bold">
            Frequently Asked Questions (FAQ)
          </h2>
        </div>

        <div className="divide-y divide-[#EFECE6]">
          {HOME_FAQS.map((faq) => (
            <div key={faq.question} className="p-3.5 sm:px-5 sm:py-4">
              <h3 className="font-display text-xs sm:text-sm font-bold text-[#1E3A5F]">
                {faq.question}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#44403C] leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
