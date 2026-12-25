
import { ArrowUp } from 'lucide-react';
import Blossom from '../components/Blossom';
import { SplitText } from '../components/text';

export default function Footer({
  onNavigate,
}: {
  onNavigate: (id: string) => void;
}) {
  return (
    <footer className="footer">
      <div className="wrap footer-wrap">

        <p className="closing">
          Made with curiosity, creativity and a little chaos.
        </p>

        <div className="footer-main">
          <div className="footer-flower" aria-hidden="true">
            <Blossom />
          </div>

          <div className="footer-right">
            <button
              type="button"
              className="btn btn-small footer-top-button"
              data-magnetic
              onClick={() => onNavigate('home')}
            >
              <ArrowUp size={16} />
              Back to top
            </button>

            <p className="footer-name">
              <SplitText text="Arshia Teotia" />
            </p>
          </div>
        </div>

        <div className="footer-end">
          <p>© {new Date().getFullYear()} Arshia Teotia</p>
        </div>

      </div>
    </footer>
  );
}
