import Link from "next/link";
import { Home, SearchX } from "lucide-react";
import BackButton from "@/components/BackButton";
import "./not-found.css";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-container">
        <div className="not-found-illustration">
          <div className="not-found-circle">
            <SearchX size={64} strokeWidth={1.4} />
          </div>

          <span className="not-found-decoration decoration-one">4</span>
          <span className="not-found-decoration decoration-two">0</span>
          <span className="not-found-decoration decoration-three">4</span>
        </div>

        <div className="not-found-content">
          <span className="not-found-label">PAGE NOT FOUND</span>

          <h1>
            Oops! Page <span>Not Found.</span>
          </h1>

          <p>
            The page you are looking for might have been removed, had its name
            changed, or is temporarily unavailable.
          </p>

          <div className="not-found-actions">
            <Link href="/" className="not-found-home">
              <Home size={18} />
              Back to Home
            </Link>

            <BackButton />
          </div>
        </div>

        <div className="not-found-footer">
          <span>© {new Date().getFullYear()} All rights reserved.</span>
          <span>Designed with passion.</span>
        </div>
      </div>
    </main>
  );
}
