export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">

        <header className="text-center border-b pb-6">
          <h1 className="text-4xl font-bold text-gray-900">
            Andrew Calistri
          </h1>

          <p className="text-gray-600 mt-2">
            (813) 601-1003 | andrewcalistri@yahoo.com
          </p>

          <p className="mt-4 text-gray-700">
            Motivated Cybersecurity student at the University of South Florida
            seeking a Summer 2026 internship to apply business and technical
            knowledge in cybersecurity, cloud computing, and data management.
            Eager to contribute to a team focused on protecting systems,
            solving problems, and improving network security.
          </p>
        </header>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold border-b pb-2">
            Education
          </h2>

          <div className="mt-4">
            <h3 className="font-bold">
              University of South Florida
            </h3>

            <p className="text-gray-700">
              Bachelor of Science in Information Assurance and Cybersecurity
              Management
            </p>

            <p className="text-gray-600">
              May 2023 – May 2027 | Tampa, FL
            </p>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold border-b pb-2">
            Experience
          </h2>

          <div className="mt-4">
            <h3 className="font-bold">
              Database and Records Assistant
            </h3>

            <p className="text-gray-600">
              Florida Jetclean | Tarpon Springs, FL
            </p>

            <p className="text-gray-600">
              May 2025 – August 2025
            </p>

            <ul className="list-disc ml-6 mt-3 space-y-2 text-gray-700">
              <li>
                Updated and maintained company databases to ensure accurate,
                accessible records while organizing and digitizing files.
              </li>

              <li>
                Compiled structured reports supporting operational decisions
                and improved documentation processes.
              </li>

              <li>
                Optimized business storage processes to reduce retrieval time,
                minimize data errors, and improve workflow efficiency.
              </li>
            </ul>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold border-b pb-2">
            Technical Skills
          </h2>

          <div className="mt-4 space-y-3 text-gray-700">
            <p>
              <span className="font-semibold">Languages:</span> Basic Python,
              JavaScript, HTML, LaTeX, MySQL/SQL
            </p>

            <p>
              <span className="font-semibold">Security Tools:</span> Wireshark,
              Nessus, OpenVAS, Zenmap, PfSense, TrueNAS
            </p>

            <p>
              <span className="font-semibold">Other:</span> Database Design,
              Digital Record Organization
            </p>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold border-b pb-2">
            Projects
          </h2>

          <div className="space-y-6 mt-4">

            <div>
              <h3 className="font-bold">
                Enterprise Infrastructure and Access Control Audit
              </h3>

              <ul className="list-disc ml-6 mt-2 space-y-1 text-gray-700">
                <li>Audited user permissions and validated folder access.</li>
                <li>Analyzed ARP tables, NAT settings, LAN rules, and static routes.</li>
                <li>Verified network configurations and secure access controls.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold">
                Network Scanning and Vulnerability Assessment
              </h3>

              <ul className="list-disc ml-6 mt-2 space-y-1 text-gray-700">
                <li>Identified active hosts and open ports using Zenmap and Nessus.</li>
                <li>Performed vulnerability assessments and remediation.</li>
                <li>Created penetration testing reports with recommendations.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold">
                Network Traffic and Attack Analysis
              </h3>

              <ul className="list-disc ml-6 mt-2 space-y-1 text-gray-700">
                <li>Captured FTP, SFTP, and ICMP traffic using Wireshark.</li>
                <li>Analyzed encrypted packets and simulated attacks.</li>
                <li>Identified indicators of compromise.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold">
                Role-Based Access Control and File Sharing
              </h3>

              <ul className="list-disc ml-6 mt-2 space-y-1 text-gray-700">
                <li>Implemented role-based permissions and SMB shares.</li>
                <li>Validated secure access restrictions.</li>
                <li>Corrected security configurations to prevent unauthorized access.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold">
                Essential Rules of Management Presentation
              </h3>

              <ul className="list-disc ml-6 mt-2 space-y-1 text-gray-700">
                <li>Demonstrated leadership through teamwork and accountability.</li>
                <li>Maintained documentation for organizational efficiency.</li>
                <li>Promoted professional standards and employee development.</li>
              </ul>
            </div>

          </div>
        </section>

        <footer className="mt-10 border-t pt-6 text-center text-gray-500">
          © 2026 Andrew Calistri
        </footer>

      </div>
    </main>
  );
}