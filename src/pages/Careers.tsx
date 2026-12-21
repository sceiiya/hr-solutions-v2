import { Link } from 'react-router-dom';
import { jobOpenings } from '../data/seedData';
import { MapPin, Clock, ArrowRight, Briefcase } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { PAGE_SEO } from '../seo/pages';

export function Careers() {
  usePageSeo(PAGE_SEO.careers);
  const activeJobs = jobOpenings.filter(job => job.isActive);

  return (
    <div className="max-w-6xl mx-auto py-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-emerald-800 mb-4">
          Join Our Team
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          We're looking for talented individuals to help us build the future. 
          Explore our open positions and find your perfect fit.
        </p>
      </div>

      <div className="grid gap-6">
        {activeJobs.map((job) => (
          <div key={job.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-800 mb-2">{job.title}</h2>
                  <p className="text-emerald-600 font-medium mb-3">{job.department}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" /> {job.type}
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" /> {job.department}
                    </span>
                  </div>
                </div>
                
                <Link 
                  to="/apply"
                  state={{ selectedJob: job }}
                  className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2 px-6 rounded-md transition-all shrink-0"
                >
                  Apply Now <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              
              <div className="mt-4 pt-4 border-t border-slate-100">
                <p className="text-slate-600 mb-4">{job.description}</p>
                
                <div>
                  <h3 className="font-semibold text-slate-700 mb-2">Requirements:</h3>
                  <ul className="list-disc list-inside text-slate-600 space-y-1">
                    {job.requirements.map((req, index) => (
                      <li key={index}>{req}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {activeJobs.length === 0 && (
        <div className="text-center py-12">
          <Briefcase className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-600 mb-2">No Open Positions</h3>
          <p className="text-slate-500">Check back later for new opportunities!</p>
        </div>
      )}
    </div>
  );
}
