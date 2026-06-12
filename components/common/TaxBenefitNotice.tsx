interface TaxBenefitNoticeProps {
  className?: string;
}

const TaxBenefitNotice = ({ className = "" }: TaxBenefitNoticeProps) => {
  return (
    <section
      className={`py-4 px-4 sm:px-6 lg:px-8 bg-red-100 border-[#3eb249] ${className}`}
    >
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-[#3eb249] font-semibold text-sm sm:text-base">
          80G Tax Benefit Available: Donations made to Kalyan Dhara Trust are
          eligible for income tax exemption under Section 80G.
        </p>
      </div>
    </section>
  );
};

export default TaxBenefitNotice;
