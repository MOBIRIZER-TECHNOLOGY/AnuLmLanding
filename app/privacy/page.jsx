import DocPage from "../../components/DocPage";

export const metadata = { title: "Privacy policy · AnuLM" };

export default function Privacy() {
  return (
    <DocPage title="Privacy policy">
      <p>Last updated: placeholder date</p>
      <h2>The short version · छोटे में</h2>
      <p>AnuLM runs on your phone. What a child writes, says or photographs in the AnuLM study app is processed on the phone and is not sent to us or to anyone else. बच्चे का डेटा फ़ोन से बाहर नहीं जाता।</p>
      <h2>What the app processes on the phone</h2>
      <ul>
        <li>Photos of copies and book pages, to check answers and explain.</li>
        <li>Voice, to check pronunciation and for voice mode.</li>
        <li>Notes, to-do items and learning progress, kept in the app's storage on the phone.</li>
      </ul>
      <h2>What leaves the phone</h2>
      <p>Nothing of the above. The model and answers work without internet. If a future feature needs the internet (for example downloading a new model version), this policy will say exactly what is sent before it ships.</p>
      <h2>Children</h2>
      <p>The study app is made for school children. We do not collect children's personal data. Parents and schools can delete all app data by clearing the app's storage or uninstalling it.</p>
      <h2>This website</h2>
      <p>This site does not use advertising trackers. If you turn on update notifications, that choice is stored only in your browser.</p>
      <h2>Pilots for organisations</h2>
      <p>Each school, NGO or company pilot gets its own agreement on data. The default is the same: processing stays on the device.</p>
      <h2>Contact</h2>
      <p>Contact details will be added here.</p>
    </DocPage>
  );
}
