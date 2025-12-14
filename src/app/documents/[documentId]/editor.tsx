"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import { useStorage } from "@liveblocks/react";
import StarterKit from "@tiptap/starter-kit";
import { TaskItem, TaskList } from "@tiptap/extension-list";
import { TableKit } from "@tiptap/extension-table";
import ImageResize from "tiptap-extension-resize-image";
import { useEditorStore } from "@/store/use-editor-store";
import { useLiveblocksExtension } from "@liveblocks/react-tiptap";
import { TextStyleKit } from "@tiptap/extension-text-style";
import Highlight from "@tiptap/extension-highlight";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import Youtube from "@tiptap/extension-youtube";

import {
  LEFT_MARGINS_DEFAULT,
  RIGHT_MARGINS_DEFAULT,
} from "@/constants/margins";

import Ruler from "./ruler";
import { Threads } from "./Threads";


interface EditorProps {
  initialContent: string | undefined;
}

export default function Editor({ initialContent }: EditorProps) {
  const leftMargin = useStorage((root) => root.leftMargin);
  const rightMargin = useStorage((root) => root.rightMargin);

  const liveblocks = useLiveblocksExtension({
    initialContent,
    offlineSupport_experimental: true,
  });

  const { setEditor } = useEditorStore();
  const editor = useEditor({
    //^ now no matter what, our toolbar will be up to date with all the changes taking place in the editor
    onCreate({ editor }) {
      setEditor(editor);
    },
    onDestroy() {
      setEditor(null);
    },
    onUpdate({ editor }) {
      setEditor(editor);
    },
    onSelectionUpdate({ editor }) {
      setEditor(editor);
    },
    onTransaction({ editor }) {
      setEditor(editor);
    },
    onFocus({ editor }) {
      setEditor(editor);
    },
    onBlur({ editor }) {
      setEditor(editor);
    },
    onContentError({ editor }) {
      setEditor(editor);
    },
    editorProps: {
      attributes: {
        style: `padding-left:${leftMargin ?? LEFT_MARGINS_DEFAULT}px; padding-right:${rightMargin ?? RIGHT_MARGINS_DEFAULT}px;`,
        class:
          "focus:outline-none print:border-0 bg-white border border-[#C7C7C7] flex flex-col min-h-[1054px] w-[816px] pt-10 pr-14 pb-10 cursor-text",
      },
    },
    extensions: [
      liveblocks,
      StarterKit.configure({
        link: false,
        undoRedo: false,
      }),
      Link.configure({
        openOnClick: false,
        autolink: false,
        defaultProtocol: "https",
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Highlight.configure({ multicolor: true }),
      TextStyleKit,
      TableKit,
      TaskList,
      ImageResize,
      Youtube.configure({
        controls: true,
        nocookie: true,
        autoplay: false,
        width: 480,
        height: 320,
        allowFullscreen: true,
        progressBarColor: "blue",
      }),
      TaskItem.configure({
        nested: true,
      }),
    ],
    immediatelyRender: false,
  });

  return (
    <>
      <div className="size-full overflow-x-auto bg-[#F9FBFD] px-4 print:p-0 print:bg-white print:overflow-visible">
        <Ruler />
        <div className="min-w-max flex justify-center w-[816px] py-4 print:py-0 mx-auto print:w-full print:min-w-0">
          <EditorContent editor={editor} />
          <Threads editor={editor} />
        </div>
      </div>
    </>
  );
}
