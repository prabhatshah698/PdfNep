import Link from "next/link";
import { FileText, Mail, Heart } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-gray-200 bg-gradient-to-b from-white to-gray-50">
      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600 shadow-md">
                <span className="text-sm font-black text-white">
                  PN
                </span>
              </div>

              <h2 className="text-xl font-black tracking-tight text-gray-900">
                Pdf<span className="text-red-600">Nep</span>
              </h2>
            </div>

            <p className="mt-5 text-sm leading-7 text-gray-600">
              Fast, secure and easy-to-use document tools.
              Convert, compress, merge and manage your files
              online with just a few clicks.
            </p>
          </div>

          {/* Tools */}
          <div>
            <h3 className="mb-5 text-base font-semibold text-gray-900">
              Popular Tools
            </h3>

            <div className="flex flex-col gap-3 text-sm">

              <Link
                href="/word-to-pdf"
                className="text-gray-600 transition hover:text-blue-600"
              >
                Word to PDF
              </Link>

              <Link
                href="/ppt-to-pdf"
                className="text-gray-600 transition hover:text-blue-600"
              >
                PPT to PDF
              </Link>

              <Link
                href="/image-to-pdf"
                className="text-gray-600 transition hover:text-blue-600"
              >
                Image to PDF
              </Link>

              <Link
                href="/pdf-compressor"
                className="text-gray-600 transition hover:text-blue-600"
              >
                Compress PDF
              </Link>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-base font-semibold text-gray-900">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm">

              <Link
                href="/"
                className="text-gray-600 transition hover:text-blue-600"
              >
                Home
              </Link>

              <Link
                href="#tools"
                className="text-gray-600 transition hover:text-blue-600"
              >
                All Tools
              </Link>

              <Link
                href="/qr-generator"
                className="text-gray-600 transition hover:text-blue-600"
              >
                QR Generator
              </Link>

              <Link
                href="/edit-pdf"
                className="text-gray-600 transition hover:text-blue-600"
              >
                Edit PDF
              </Link>

            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-base font-semibold text-gray-900">
              Contact
            </h3>

            <div className="flex items-center gap-3 text-sm text-gray-600">
              <Mail className="h-4 w-4 text-blue-600" />

              <span>support@doctoolshub.com</span>
            </div>

            <p className="mt-5 text-sm leading-7 text-gray-600">
              Need help or have suggestions?
              We'd love to hear from you and improve
              DocTools Hub together.
            </p>
          </div>

        </div>

        {/* Bottom */}

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-gray-200 pt-8 md:flex-row">

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-gray-700">
              DocTools Hub
            </span>
            . All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-sm text-gray-500">
            Thank You
            <Heart className="h-4 w-4 fill-red-500 text-red-500" />
            Visit Again
          </p>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Designed & Built by</span>

            <span className="font-semibold text-gray-900">
              Prabhat Shah
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
}