"use client";

import { api } from "../../../convex/_generated/api";
import { usePaginatedQuery } from "convex/react";

import NavbarForHome from "./navbar";
import TemplatesGallery from "./templates-gallery";

import DocumentsTable from "./documents-table";
import useSearchParam from "@/hooks/use-searchParam";

export default function Home() {
  const [search] = useSearchParam();
  const { results, status, loadMore } = usePaginatedQuery(
    api.documents.get,
    { search },
    { initialNumItems: 5 }
  );

  return (
    <div className="flex min-h-screen flex-col">
      <div className="fixed top-0 left-0 right-0 z-10 h-16 bg-white p-4">
        <NavbarForHome />
      </div>
      <div className="mt-16">
        <TemplatesGallery />
        <DocumentsTable
          documents={results}
          loadMore={loadMore}
          status={status}
        />
      </div>
    </div>
  );
}
