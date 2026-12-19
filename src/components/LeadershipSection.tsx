import { useState } from 'react';
import {
  Award,
  Building2,
  Calendar,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Eye,
  FileCheck2,
  Landmark,
  ShieldCheck,
  ZoomIn,
} from 'lucide-react';
import {
  COMPANY_MILESTONES,
  GOVERNMENT_CREDENTIALS,
  TEAM_INTRO,
  TEAM_MEMBERS,
  type CertificateItem,
  type GovernmentCredential,
  type TeamMemberProfile,
} from '../data/team';
import { Reveal, StaggerContainer, StaggerItem } from './MotionPrimitives';
import type { ViewerPayload } from './CertificateViewerModal';

interface ViewerTriggerProps {
  onOpenViewer: (payload: ViewerPayload) => void;
}

function buildCertViewerPayload(
  cert: CertificateItem,
  member: TeamMemberProfile
): ViewerPayload {
  const meta: Array<{ label: string; value: string }> = [
    { label: 'Awarded To', value: cert.recipientLabel },
    { label: 'Team Member & Role', value: `${member.name} — ${member.designation}` },
    { label: 'Issuing Organisation', value: cert.issuingOrganisation },
    { label: 'Specialisation', value: cert.specialisation },
  ];
  if (cert.collaborationNote) {
    meta.push({ label: 'Branding Shown', value: cert.collaborationNote });
  }
  if (cert.signatory) {
    meta.push({ label: 'Signatory', value: cert.signatory });
  }
  if (cert.issueDate) {
    meta.push({ label: 'Issue Date', value: cert.issueDate });
  }
  if (cert.expiryDate) {
    meta.push({ label: 'Expiry Date', value: cert.expiryDate });
  }
  if (cert.credentialId) {
    meta.push({ label: 'Certificate / Credential ID', value: cert.credentialId });
  }

  return {
    title: cert.title,
    subtitle: `${member.name} · Verified Certificate`,
    fileUrl: cert.fileUrl,
    fileType: cert.fileType,
    altText: cert.altText,
    description: cert.description,
    meta,
    note: 'Displayed directly from the original uploaded certificate. Fields not printed on the document (such as issue date or credential ID) are intentionally omitted rather than assumed.',
  };
}

function buildGovViewerPayload(cred: GovernmentCredential): ViewerPayload {
  return {
    title: cred.title,
    subtitle: 'Official Government Registration',
    fileUrl: cred.fileUrl,
    fileType: cred.fileType,
    pageImages: cred.pageImages,
    description: `Registered Micro enterprise under ${cred.issuingAuthority}. Major activity: ${cred.majorActivity}.`,
    meta: [
      { label: 'Udyam Registration Number', value: cred.registrationNumber },
      { label: 'Name of Enterprise', value: cred.enterpriseName },
      {
        label: 'Enterprise Type',
        value: `${cred.enterpriseType} (${cred.classificationYear}, classified ${cred.classificationDate})`,
      },
      { label: 'Major Activity', value: cred.majorActivity },
      { label: 'Date of Incorporation', value: cred.incorporationDate },
      { label: 'Date of Commencement', value: cred.commencementDate },
      { label: 'Date of Udyam Registration', value: cred.registrationDate },
      { label: 'Registered Address', value: cred.officialAddress },
      { label: 'District Office / MSME-DFO', value: cred.districtOffice },
      { label: 'Registered Mobile / Email', value: `${cred.mobile} · ${cred.email}` },
    ],
    note: cred.disclaimer,
  };
}

/**
 * Section 4: Government Registrations & Official Credentials
 */
export function GovernmentCredentialsSection({ onOpenViewer }: ViewerTriggerProps) {
  const [showNicTable, setShowNicTable] = useState(false);

  return (
    <section id="government-credentials" className="scroll-mt-24 space-y-8">
      <Reveal className="max-w-3xl space-y-2.5">
        <p className="text-xs font-semibold tracking-wide text-[#2457A7]">
          Official Company Credentials
        </p>
        <h2 className="font-[var(--font-display)] text-2xl sm:text-[34px] font-bold text-[#101827] tracking-tight leading-tight">
          Government Registrations & Official Credentials
        </h2>
        <p className="text-[15px] text-slate-600 leading-relaxed">
          Building our business on a foundation of professional credibility, transparency and commitment.
        </p>
      </Reveal>

      <div className="space-y-6">
        {GOVERNMENT_CREDENTIALS.map((cred) => (
          <Reveal key={cred.id}>
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-[0_12px_36px_rgba(16,24,39,0.06)]">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left: Crisp original document preview block */}
                <div className="lg:col-span-5 bg-[#0B1220] text-white p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden edh-grid-dark">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 edh-dark-wash"
                  />
                  <div className="relative z-10 space-y-4">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C8A45D]">
                      <Landmark className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Government of India · MSME</span>
                    </div>

                    <div>
                      <h3 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold leading-snug text-white">
                        {cred.title}
                      </h3>
                      <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                        {cred.issuingAuthority}
                      </p>
                    </div>

                    {/* Ordered actual certificate page previews (Page 1 & Page 2) */}
                    <div className="grid grid-cols-2 gap-3">
                      {cred.pageImages.map((page) => (
                        <button
                          key={page.url}
                          type="button"
                          onClick={() => onOpenViewer(buildGovViewerPayload(cred))}
                          aria-label={`View ${cred.title} — ${page.label}`}
                          className="group/page rounded-xl bg-white p-1.5 shadow-[0_14px_32px_rgba(0,0,0,0.32)] border border-white/25 hover:border-[#C8A45D] transition-all cursor-pointer text-left flex flex-col gap-1.5"
                        >
                          <div className="aspect-[3/4] w-full rounded-lg overflow-hidden bg-white border border-slate-200 relative">
                            <img
                              src={page.url}
                              alt={page.alt}
                              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover/page:scale-[1.03]"
                            />
                            <span className="absolute bottom-1.5 right-1.5 w-6 h-6 rounded-md bg-[#101827]/85 text-white flex items-center justify-center group-hover/page:bg-[#2457A7] transition-colors">
                              <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                          </div>
                          <span className="block px-1 pb-0.5 text-[10.5px] font-semibold text-[#101827] text-center">
                            {page.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="relative z-10 flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenViewer(buildGovViewerPayload(cred))}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#101827] bg-white hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
                      View Certificate
                    </button>
                    <a
                      href={cred.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-xs font-semibold text-white border border-white/25 hover:border-[#C8A45D] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      Original PDF
                    </a>
                  </div>
                </div>

                {/* Right: Verified extracted registration details */}
                <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-slate-200">
                      <div>
                        <p className="text-[11px] font-semibold text-slate-500">
                          Udyam Registration Number
                        </p>
                        <p className="font-[var(--font-display)] text-xl sm:text-2xl font-bold tabular-nums text-[#101827] tracking-tight mt-0.5 break-all">
                          {cred.registrationNumber}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2457A7] bg-[#F3F6FA] border border-slate-200 px-3 py-1.5 rounded-md">
                        <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                        {cred.enterpriseType} · {cred.majorActivity}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                      <div>
                        <p className="text-[11px] font-semibold text-slate-500">
                          Name of Enterprise
                        </p>
                        <p className="font-semibold text-[#101827] mt-0.5">
                          {cred.enterpriseName}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-slate-500">
                          Classification Year & Date
                        </p>
                        <p className="font-medium text-[#101827] mt-0.5 tabular-nums">
                          {cred.classificationYear} · {cred.classificationDate}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-slate-500">
                          Incorporation / Commencement
                        </p>
                        <p className="font-medium text-[#101827] mt-0.5 tabular-nums">
                          {cred.incorporationDate}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold text-slate-500">
                          Date of Udyam Registration
                        </p>
                        <p className="font-medium text-[#101827] mt-0.5 tabular-nums">
                          {cred.registrationDate}
                        </p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-[11px] font-semibold text-slate-500">
                          Official Registered Address
                        </p>
                        <p className="font-medium text-[#101827] mt-0.5 leading-relaxed">
                          {cred.officialAddress}
                        </p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-[11px] font-semibold text-slate-500">
                          Jurisdiction / Assistance Office
                        </p>
                        <p className="text-slate-700 mt-0.5">{cred.districtOffice}</p>
                      </div>
                    </div>

                    {/* Collapsible 7 NIC Activity Codes */}
                    <div className="pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => setShowNicTable((prev) => !prev)}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#2457A7] hover:text-[#1B4383] transition-colors cursor-pointer"
                      >
                        {showNicTable ? (
                          <>
                            Hide {cred.nicActivities.length} Registered NIC Activity Codes
                            <ChevronUp className="w-4 h-4" aria-hidden="true" />
                          </>
                        ) : (
                          <>
                            View {cred.nicActivities.length} Registered NIC Activity Codes
                            <ChevronDown className="w-4 h-4" aria-hidden="true" />
                          </>
                        )}
                      </button>

                      {showNicTable && (
                        <div className="mt-3 overflow-x-auto border border-slate-200 rounded-xl">
                          <table className="w-full text-left border-collapse text-xs">
                            <thead>
                              <tr className="bg-[#F3F6FA] border-b border-slate-200 text-slate-600">
                                <th className="py-2.5 px-3 font-semibold">S.No.</th>
                                <th className="py-2.5 px-3 font-semibold">NIC Code</th>
                                <th className="py-2.5 px-3 font-semibold">Service Description</th>
                                <th className="py-2.5 px-3 font-semibold">Activity</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {cred.nicActivities.map((nic) => (
                                <tr key={nic.nic5}>
                                  <td className="py-2.5 px-3 tabular-nums text-slate-500">
                                    {nic.sno}
                                  </td>
                                  <td className="py-2.5 px-3 tabular-nums font-semibold text-[#101827] whitespace-nowrap">
                                    {nic.nic5}
                                  </td>
                                  <td className="py-2.5 px-3 text-slate-700">
                                    {nic.description}
                                  </td>
                                  <td className="py-2.5 px-3 text-slate-600">
                                    {nic.activity}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Explicit honest scope note */}
                  <p className="text-xs text-slate-600 leading-relaxed bg-[#F3F6FA] border border-slate-200 rounded-xl p-4">
                    <ShieldCheck
                      className="w-4 h-4 text-[#2457A7] inline-block mr-1.5 -mt-0.5"
                      aria-hidden="true"
                    />
                    {cred.disclaimer}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/**
 * Sections 5, 6, 7 & 8:
 * Meet the Minds Behind EDH + Company Story + Founder (Patel Vedant) + Co-Founder (Patel Jaimin) + MD (Gondaliya Kathan)
 */
export function LeadershipTeamSection() {
  const founder = TEAM_MEMBERS.find((m) => m.id === 'patel-vedant') ?? TEAM_MEMBERS[0];
  const otherLeaders = TEAM_MEMBERS.filter((m) => m.id !== founder.id);

  return (
    <section id="leadership-team" className="scroll-mt-24 space-y-12">
      {/* Section 5: Heading + Three Perspectives story */}
      <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
        <div className="lg:col-span-6 space-y-3">
          <p className="text-xs font-semibold tracking-wide text-[#2457A7]">
            Leadership Team
          </p>
          <h2 className="font-[var(--font-display)] text-3xl sm:text-[38px] font-bold text-[#101827] tracking-tight leading-[1.1]">
            {TEAM_INTRO.sectionTitle}
          </h2>
          <p className="text-[15.5px] text-slate-600 leading-relaxed max-w-xl">
            {TEAM_INTRO.subtitle}
          </p>
        </div>

        <div className="lg:col-span-6 bg-[#F3F6FA] border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-3.5">
          <h3 className="font-[var(--font-display)] text-lg font-bold text-[#101827]">
            {TEAM_INTRO.storyTitle}
          </h3>
          {TEAM_INTRO.storyParagraphs.map((para) => (
            <p key={para} className="text-sm text-slate-600 leading-relaxed">
              {para}
            </p>
          ))}
          <div className="pt-2 border-t border-slate-200/80 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-[#2457A7]">
            {TEAM_INTRO.capabilities.map((cap) => (
              <span key={cap}>· {cap}</span>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Section 6: Founder — Patel Vedant (Prominent Corporate Feature Card) */}
      <Reveal>
        <article
          id="leader-founder"
          className="scroll-mt-24 group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-[0_14px_40px_rgba(16,24,39,0.06)] hover:border-[#2457A7]/40 transition-colors"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Portrait frame — preserves exact original photograph */}
            <div className={`lg:col-span-5 ${founder.photoBg} relative overflow-hidden`}>
              <div className="aspect-[4/5] w-full max-h-[520px] lg:max-h-none lg:h-full overflow-hidden">
                <img
                  src={founder.photoUrl}
                  alt={founder.photoAlt}
                  style={{ objectPosition: founder.photoPosition }}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] brightness-[1.02] contrast-[1.02]"
                />
              </div>
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-y-0 right-0 w-[1px] bg-slate-200"
              />
            </div>

            {/* Founder profile details */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-7">
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold tracking-wider text-[#C8A45D]">
                    {founder.designation.toUpperCase()} · ELEVATE DIGITAL HUB
                  </p>
                  <h3 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold text-[#101827] tracking-tight">
                    {founder.name}
                  </h3>
                </div>

                <p className="text-[15.5px] sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  {founder.introduction}
                </p>

                <div className="pt-2">
                  <p className="text-xs font-semibold text-[#101827] mb-3">
                    Areas of Expertise
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {founder.expertise.map((skill) => (
                      <span
                        key={skill}
                        className="px-3.5 py-1.5 text-xs font-semibold text-[#101827] bg-[#F3F6FA] border border-slate-200 rounded-md"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <a
                  href="#certifications-vedant"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#2457A7] hover:text-[#1B4383] transition-colors"
                >
                  <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                  View Patel Vedant’s Certifications ({founder.certificates.length})
                </a>
                <span className="text-[11px] font-medium text-slate-500">
                  Original leadership photograph
                </span>
              </div>
            </div>
          </div>
        </article>
      </Reveal>

      {/* Sections 7 & 8: Co-Founder (Patel Jaimin) & Managing Director (Gondaliya Kathan) */}
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {otherLeaders.map((member) => (
          <StaggerItem key={member.id} className="h-full">
            <article
              id={`leader-${member.slug}`}
              className="scroll-mt-24 group h-full rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-[0_10px_30px_rgba(16,24,39,0.05)] hover:border-[#2457A7]/40 transition-all duration-300 flex flex-col"
            >
              {/* Consistent portrait frame matching Founder presentation */}
              <div className={`${member.photoBg} relative overflow-hidden border-b border-slate-200`}>
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={member.photoUrl}
                    alt={member.photoAlt}
                    style={{ objectPosition: member.photoPosition }}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] brightness-[1.02] contrast-[1.02]"
                  />
                </div>
              </div>

              <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold tracking-wider text-[#C8A45D]">
                      {member.designation.toUpperCase()}
                    </p>
                    <h3 className="font-[var(--font-display)] text-2xl sm:text-[26px] font-bold text-[#101827] tracking-tight">
                      {member.name}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {member.introduction}
                  </p>

                  <div className="pt-1">
                    <p className="text-[11px] font-semibold text-slate-500 mb-2.5">
                      Areas of Expertise
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {member.expertise.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 text-xs font-semibold text-[#101827] bg-[#F3F6FA] border border-slate-200 rounded-md"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Only render certificate quick link for members who actually have certificate galleries */}
                {member.showCertificateSection && member.certificates.length > 0 && (
                  <div className="pt-4 border-t border-slate-100">
                    <a
                      href={`#certifications-${member.id.replace('patel-', '')}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#2457A7] hover:text-[#1B4383] transition-colors"
                    >
                      <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                      View {member.name}’s Verified Certificate
                      {member.certificates.length > 1 ? 's' : ''} ({member.certificates.length})
                    </a>
                  </div>
                )}
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}

/**
 * Section 9: Individual Professional Certifications
 * Strictly separated across Patel Vedant (A), Patel Jaimin (B), and Gondaliya Kathan (C).
 */
export function ProfessionalCertificationsSection({ onOpenViewer }: ViewerTriggerProps) {
  const certifiedProfiles = TEAM_MEMBERS.filter((m) => m.showCertificateSection);

  return (
    <section id="professional-certifications" className="scroll-mt-24 space-y-10">
      <Reveal className="max-w-3xl space-y-2.5">
        <p className="text-xs font-semibold tracking-wide text-[#2457A7]">
          Individual Credentials
        </p>
        <h2 className="font-[var(--font-display)] text-2xl sm:text-[34px] font-bold text-[#101827] tracking-tight leading-tight">
          Professional Certifications
        </h2>
        <p className="text-[15px] text-slate-600 leading-relaxed">
          Original certificates are listed strictly under the individual team member named on each document. Click any certificate to inspect it in full-resolution zoom view.
        </p>
      </Reveal>

      <div className="space-y-8">
        {certifiedProfiles.map((member, idx) => {
          const letter = String.fromCharCode(65 + idx);
          return (
            <Reveal key={member.id}>
              <div
                id={`certifications-${member.id.replace('patel-', '')}`}
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-[#F3F6FA] p-5 sm:p-8 space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-slate-200">
                  <div>
                    <p className="text-xs font-semibold text-[#C8A45D]">
                      {letter}. {member.designation}
                    </p>
                    <h3 className="font-[var(--font-display)] text-xl sm:text-2xl font-bold text-[#101827] mt-0.5">
                      {member.name} — Professional Certifications
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-slate-600 tabular-nums">
                    {member.certificates.length > 0
                      ? `${member.certificates.length} verified certificate${
                          member.certificates.length > 1 ? 's' : ''
                        }`
                      : 'Pending upload'}
                  </span>
                </div>

                {member.certificates.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {member.certificates.map((cert) => (
                      <article
                        key={cert.id}
                        className="group bg-white border border-slate-200 rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(16,24,39,0.05)] hover:border-[#2457A7]/50 transition-all duration-300 flex flex-col"
                      >
                        <button
                          type="button"
                          onClick={() => onOpenViewer(buildCertViewerPayload(cert, member))}
                          aria-label={`View full size: ${cert.title}`}
                          className="relative aspect-[4/3] w-full bg-white p-3 border-b border-slate-100 overflow-hidden cursor-pointer text-left"
                        >
                          <img
                            src={cert.fileUrl}
                            alt={cert.altText}
                            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                          <span className="inline-flex items-center gap-1.5 absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-[#101827]/90 text-white text-[11px] font-semibold opacity-95 group-hover:bg-[#2457A7] transition-colors">
                            <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                            Zoom & Inspect
                          </span>
                        </button>

                        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                          <div className="space-y-2.5">
                            <p className="text-xs font-semibold text-[#2457A7]">
                              {cert.issuingOrganisation}
                            </p>
                            <h4 className="font-[var(--font-display)] text-lg font-bold text-[#101827] leading-snug">
                              {cert.title}
                            </h4>
                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {cert.description}
                            </p>
                            <div className="pt-2 space-y-1 text-xs text-slate-600 border-t border-slate-100">
                              <p>
                                <strong className="text-[#101827]">Named on certificate:</strong>{' '}
                                {cert.recipientLabel}
                              </p>
                              <p>
                                <strong className="text-[#101827]">Focus:</strong>{' '}
                                {cert.specialisation}
                              </p>
                              {cert.issueDate && (
                                <p>
                                  <strong className="text-[#101827]">Issued:</strong>{' '}
                                  <span className="tabular-nums">{cert.issueDate}</span>
                                  {cert.expiryDate ? (
                                    <>
                                      {' '}
                                      · <strong className="text-[#101827]">Valid until:</strong>{' '}
                                      <span className="tabular-nums">{cert.expiryDate}</span>
                                    </>
                                  ) : null}
                                </p>
                              )}
                              {cert.credentialId && (
                                <p>
                                  <strong className="text-[#101827]">Certificate ID:</strong>{' '}
                                  <span className="tabular-nums">{cert.credentialId}</span>
                                </p>
                              )}
                              {cert.signatory && (
                                <p>
                                  <strong className="text-[#101827]">Signed by:</strong>{' '}
                                  {cert.signatory}
                                </p>
                              )}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => onOpenViewer(buildCertViewerPayload(cert, member))}
                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#101827] hover:bg-[#2457A7] rounded-lg transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                            View Original Certificate
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white border border-dashed border-slate-300 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4">
                    <span className="w-11 h-11 rounded-xl bg-[#F3F6FA] border border-slate-200 flex items-center justify-center shrink-0">
                      <Award className="w-5 h-5 text-[#C8A45D]" aria-hidden="true" />
                    </span>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[#101827]">
                        Certificate gallery ready for original uploads
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {member.pendingCertificatesNote}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/**
 * Section 10: Company Achievements & Milestones (Strictly Verified Facts Only)
 */
export function CompanyMilestonesSection() {
  return (
    <section id="achievements-milestones" className="scroll-mt-24 space-y-10">
      <Reveal className="max-w-3xl space-y-2.5">
        <p className="text-xs font-semibold tracking-wide text-[#2457A7]">
          Verified Progress
        </p>
        <h2 className="font-[var(--font-display)] text-2xl sm:text-[34px] font-bold text-[#101827] tracking-tight leading-tight">
          Our Achievements & Milestones
        </h2>
        <p className="text-[15px] text-slate-600 leading-relaxed">
          We publish only factual company milestones, official registrations and verified team credentials—never fabricated awards, client counts or unsubstantiated growth statistics.
        </p>
      </Reveal>

      <div className="relative pl-6 sm:pl-9 border-l border-slate-200 space-y-6">
        {COMPANY_MILESTONES.map((milestone) => (
          <Reveal key={milestone.id}>
            <div className="relative bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 hover:border-[#2457A7]/40 transition-colors shadow-[0_4px_18px_rgba(16,24,39,0.03)]">
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[43px] top-6 w-3.5 h-3.5 rounded-full bg-[#2457A7] ring-4 ring-white border border-[#C8A45D]"
              />

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mb-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#C8A45D] tabular-nums">
                  {milestone.category === 'Registration' ? (
                    <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  {milestone.dateOrLabel}
                </span>
                <span className="text-slate-400">·</span>
                <span className="font-semibold text-[#2457A7]">{milestone.category}</span>
              </div>

              <h3 className="font-[var(--font-display)] text-lg sm:text-xl font-bold text-[#101827]">
                {milestone.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {milestone.description}
              </p>
              {milestone.reference && (
                <p className="mt-3 pt-3 border-t border-slate-100 text-[11.5px] font-medium text-slate-500">
                  Source / Reference: {milestone.reference}
                </p>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
