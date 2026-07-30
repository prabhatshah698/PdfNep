"use client";

import {
  DndContext,
  closestCenter,
} from "@dnd-kit/core";

import {
  SortableContext,
  rectSortingStrategy,
} from "@dnd-kit/sortable";

import PdfPageCard from "./PdfPageCard";

interface Page {

  id: string;

  pageNumber: number;

  thumbnail: string;

  rotation: number;

}

interface Props {

  pages: Page[];

  reorderPages: (
    activeId: string,
    overId: string
  ) => void;

  rotatePage: (
    id: string
  ) => void;

  duplicatePage: (
    id: string
  ) => void;

  deletePage: (
    id: string
  ) => void;

}

export default function PageGrid({

  pages,

  reorderPages,

  rotatePage,

  duplicatePage,

  deletePage,

}: Props) {

  return (

    <DndContext

      collisionDetection={closestCenter}

      onDragEnd={({

        active,

        over,

      }) => {

        if (!over) return;

        if (
          active.id !== over.id
        ) {

          reorderPages(
            active.id.toString(),
            over.id.toString()
          );

        }

      }}

    >

      <SortableContext

        items={pages.map(
          (page) => page.id
        )}

        strategy={
          rectSortingStrategy
        }

      >

        <div
          className="
            mt-10
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            xl:grid-cols-5
            gap-6
          "
        >

          {pages.map((page) => (

            <PdfPageCard

              key={page.id}

              id={page.id}

              pageNumber={
                page.pageNumber
              }

              thumbnail={
                page.thumbnail
              }

              rotation={
                page.rotation
              }

              rotatePage={
                rotatePage
              }

              duplicatePage={
                duplicatePage
              }

              deletePage={
                deletePage
              }

            />

          ))}

        </div>

      </SortableContext>

    </DndContext>

  );
}