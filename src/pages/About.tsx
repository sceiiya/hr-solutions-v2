import { Users, Award, FileText, Shield, Heart, Target } from 'lucide-react';
import { usePageSeo } from '../hooks/usePageSeo';
import { PAGE_SEO } from '../seo/pages';

export function About() {
  usePageSeo(PAGE_SEO.about);

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-emerald-800 mb-4">About HR Solutions</h1>
        <p className="text-xl text-slate-600">
          Your trusted partner in Human Resource Information Management
        </p>
      </div>

      {/* Mission */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Target className="w-8 h-8 text-emerald-600" />
          <h2 className="text-2xl font-bold text-slate-800">Our Mission</h2>
        </div>
        <p className="text-slate-600 text-lg">
          To provide comprehensive, user-friendly HR management solutions that empower organizations 
          to focus on what matters most — their people. We believe that great HR processes lead to 
          great workplaces, and great workplaces lead to exceptional results.
        </p>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
              <FileText className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Job Applications</h3>
          </div>
          <p className="text-slate-600">
            Streamlined application process for job seekers. Submit applications, track status, 
            and get hired faster with our intuitive system.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-cyan-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Employee Management</h3>
          </div>
          <p className="text-slate-600">
            Complete employee lifecycle management from onboarding to offboarding. 
            Keep track of all your team members in one place.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Incentive Points</h3>
          </div>
          <p className="text-slate-600">
            Reward your employees with incentive points that convert to real payroll bonuses. 
            Motivate and recognize outstanding performance.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Role-Based Access</h3>
          </div>
          <p className="text-slate-600">
            Secure role-based access control for applicants, employees, and administrators. 
            Everyone sees exactly what they need.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="bg-emerald-500 bg-opacity-90 rounded-lg shadow-md p-8 text-white">
        <div className="flex items-center gap-3 mb-6">
          <Heart className="w-8 h-8" />
          <h2 className="text-2xl font-bold">Our Values</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-bold text-lg mb-2">People First</h3>
            <p className="text-emerald-100">
              We believe every employee is valuable. Our tools help you treat them that way.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">Simplicity</h3>
            <p className="text-emerald-100">
              HR doesn't have to be complicated. We make it simple and intuitive.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">Transparency</h3>
            <p className="text-emerald-100">
              Clear processes, visible statuses, and open communication at every step.
            </p>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="text-center mt-8 text-slate-500">
        <p>
          Originally developed as a KodEgo Capstone Project.
        </p>
        <p className="text-sm mt-2">
          This is a demo application showcasing modern HR management capabilities.
        </p>
      </div>
    </div>
  );
}
