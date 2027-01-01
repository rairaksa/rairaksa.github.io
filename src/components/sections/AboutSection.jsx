import Statistic from '../ui/Statistic';
import { profileData } from '../../data/profileData';

function AboutSection() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 font-light text-sm lg:text-base text-silk/90 leading-relaxed text-justify">
        {profileData.bio.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {profileData.stats.map((stat) => (
          <Statistic key={stat.description} value={stat.value} description={stat.description} />
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
        <a
          href={profileData.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2.5 inline-flex items-center gap-2 rounded-lg border border-oceanic font-normal text-sm lg:text-base bg-oceanic text-silk hover:bg-transparent hover:text-oceanic transition-colors duration-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
          <span>Download Resume</span>
        </a>
        {profileData.coverLetterUrl && (
          <a
            href={profileData.coverLetterUrl}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 inline-flex items-center gap-2 rounded-lg border border-oceanic font-normal text-sm lg:text-base text-oceanic hover:bg-oceanic hover:text-silk transition-colors duration-200"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <span>Cover Letter</span>
          </a>
        )}
      </div>
    </div>
  );
}

export default AboutSection;
