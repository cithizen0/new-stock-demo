import { useCallback, useMemo, useState } from "react";

export const skuNoteTypes = [
  { value: "warning", label: "เตือน" },
  { value: "issue", label: "ปัญหา" },
  { value: "follow_up", label: "ติดตาม" },
  { value: "info", label: "ข้อมูล" },
];

export const seedSkuNotes = [
  {
    id: "note-001",
    sku: "0014",
    noteText: "กล่องมีรอยบุบด้านขวา ให้แยกตรวจตอนรับเข้า",
    noteType: "warning",
    createdAt: "2026-05-18T09:15:00.000Z",
    createdBy: "สมชาย",
    performedBy: "สมชาย",
    isActive: true,
  },
  {
    id: "note-002",
    sku: "0014",
    noteText: "รอเช็กจำนวนจากคลังย่อยก่อนปล่อยเข้าพื้นที่ขาย",
    noteType: "follow_up",
    createdAt: "2026-05-19T10:30:00.000Z",
    createdBy: "สมหญิง",
    performedBy: "สมหญิง",
    isActive: true,
  },
  {
    id: "note-003",
    sku: "0069",
    noteText: "ล็อตนี้เข้าเร็ว ให้หมุนออกก่อนล็อตอื่น",
    noteType: "info",
    createdAt: "2026-05-19T16:00:00.000Z",
    createdBy: "อรุณ",
    performedBy: "อรุณ",
    isActive: false,
    resolvedAt: "2026-05-20T08:45:00.000Z",
  },
  {
    id: "note-004",
    sku: "0017",
    noteText: "กลิ่นนี้ใกล้หมดอายุและสต็อกต่ำ ให้ติดตามการเคลียร์คงเหลือก่อน",
    noteType: "follow_up",
    createdAt: "2026-05-23T14:10:00.000Z",
    createdBy: "สมหญิง",
    performedBy: "สมหญิง",
    isActive: true,
  },
];

export const seedProductNotes = seedSkuNotes;

function getNextNoteId(notes) {
  const nextNumber = notes.reduce((highest, note) => {
    const match = String(note.id).match(/(\d+)$/);
    const value = match ? Number.parseInt(match[1], 10) : 0;
    return Math.max(highest, value);
  }, 0);

  return `note-${String(nextNumber + 1).padStart(3, "0")}`;
}

function sortNotes(first, second) {
  return new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime();
}

export function useSkuNotesStore(initialNotes = seedSkuNotes) {
  const [notes, setNotes] = useState(initialNotes);

  const addNote = useCallback((draftNote) => {
    let nextNote = null;

    setNotes((current) => {
      const createdBy = draftNote.createdBy?.trim() || "พนักงานหน้างาน";
      const performedBy = draftNote.performedBy?.trim() || createdBy;

      nextNote = {
        id: getNextNoteId(current),
        noteText: draftNote.noteText.trim(),
        noteType: draftNote.noteType,
        sku: draftNote.sku,
        createdAt: new Date().toISOString(),
        createdBy,
        performedBy,
        isActive: true,
      };

      return [nextNote, ...current];
    });

    return nextNote;
  }, []);

  const resolveNote = useCallback((noteId) => {
    setNotes((current) =>
      current.map((note) =>
        note.id === noteId
          ? {
              ...note,
              isActive: false,
              resolvedAt: new Date().toISOString(),
            }
          : note
      )
    );
  }, []);

  const getNotesForSku = useCallback(
    (sku) => notes.filter((note) => note.sku === sku).sort(sortNotes),
    [notes]
  );

  return useMemo(
    () => ({
      actions: {
        addNote,
        resolveNote,
      },
      getNotesForSku,
      notes,
    }),
    [addNote, getNotesForSku, notes, resolveNote]
  );
}
