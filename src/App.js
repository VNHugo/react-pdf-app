import { PDFViewer, Image } from '@react-pdf/renderer';
import { Font } from '@react-pdf/renderer';
import ReportDocument from './components/ReportDocument';
import NotoSansJP from './fonts/NotoSansJP.ttf';  // Adjust path as needed

// Register Font
Font.register({
  family: 'NotoSansJP',
  src: NotoSansJP,
});

function App() {
  return (
    <PDFViewer style={{ width: '100%', height: '100vh' }}>
      <ReportDocument />
    </PDFViewer>
  );
}

export default App;
