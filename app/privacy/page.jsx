import DocPage from "../../components/DocPage";

export const metadata = { title: "Privacy policy · AnuLM" };

export default function Privacy() {
  return (
    <DocPage title="Privacy policy">
      <p>Last updated: placeholder date</p>
      <h2>The short version · छोटे में</h2>
      <p>The AnuLM study app runs on the phone and needs no account. What a child adds, writes, says or photographs is processed on the phone and is not sent to us or to anyone else. बच्चे का डेटा फ़ोन से बाहर नहीं जाता, और कोई अकाउंट नहीं बनता।</p>
      <h2>No account</h2>
      <p>The app does not ask for a name, phone number, email or login. We have no list of who uses it.</p>
      <h2>What the app processes on the phone</h2>
      <ul>
        <li>Books the child adds, as page scans or PDF files, so that अनु can teach from them.</li>
        <li>Photos of copies, to check answers and explain.</li>
        <li>Voice, for asking by voice and pronunciation practice.</li>
        <li>Quizzes, notes, to-do items and learning progress, kept in the app's storage on the phone.</li>
      </ul>
      <h2>What leaves the phone</h2>
      <p>None of the above. Studying works without internet. If a feature needs the internet (for example downloading a newer model version), this policy will say exactly what is sent before that feature ships.</p>
      <h2>Children</h2>
      <p>The app is made for school children. We do not collect children's personal data. Parents and schools can delete everything by clearing the app's storage or uninstalling it.</p>
      <h2>This website</h2>
      <p>This site does not use advertising trackers. If you turn on update notifications, that choice is stored only in your browser.</p>
      <h2>Contact</h2>
      <p>Contact details will be added here.</p>
    </DocPage>
  );
}
