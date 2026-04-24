import { useState, useCallback } from "react";
import {
  Card,
  Category,
  templates,
  standardCategories,
  oseCategories,
} from "@/data/cards";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function fillNames(
  tpl: string,
  curP: string,
  otherP: string,
  p1: string,
  p2: string
): string {
  return tpl
    .replace(/\{P\}/g, curP)
    .replace(/\{O\}/g, otherP)
    .replace(/\{P1\}/g, p1)
    .replace(/\{P2\}/g, p2);
}

export type FilterKey = "all" | "ose_all" | Category;

export function useGame() {
  const [p1, setP1] = useState("");
  const [p2, setP2] = useState("");
  const [started, setStarted] = useState(false);
  const [oseOn, setOseOn] = useState(false);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [deck, setDeck] = useState<Card[]>([]);
  const [idx, setIdx] = useState(-1);

  const buildDeck = useCallback(
    (f: FilterKey, ose: boolean, name1: string, name2: string): Card[] => {
      let cats: Category[];
      if (f === "all")
        cats = ose
          ? [...standardCategories, ...oseCategories]
          : [...standardCategories];
      else if (f === "ose_all") cats = [...oseCategories];
      else cats = [f];

      const rawPool: { cat: Category; tpl: string }[] = [];
      cats.forEach((c) => {
        (templates[c] || []).forEach((t) => rawPool.push({ cat: c, tpl: t }));
      });

      const shuffled = shuffle(rawPool);

      return shuffled.map((item, i) => {
        const isP1Turn = i % 2 === 0;
        const curP = isP1Turn ? name1 : name2;
        const otherP = isP1Turn ? name2 : name1;
        return {
          cat: item.cat,
          text: fillNames(item.tpl, curP, otherP, name1, name2),
          who: curP,
        };
      });
    },
    []
  );

  const startGame = useCallback(
    (name1: string, name2: string) => {
      const n1 = name1.trim() || "Joueur 1";
      const n2 = name2.trim() || "Joueur 2";
      setP1(n1);
      setP2(n2);
      setStarted(true);
      setDeck(buildDeck("all", false, n1, n2));
      setIdx(-1);
      setFilter("all");
      setOseOn(false);
    },
    [buildDeck]
  );

  const draw = useCallback(() => {
    if (deck.length === 0) return;
    setIdx((prev) => {
      const next = prev + 1;
      if (next >= deck.length) {
        setDeck(buildDeck(filter, oseOn, p1, p2));
        return 0;
      }
      return next;
    });
  }, [deck, filter, oseOn, p1, p2, buildDeck]);

  const remix = useCallback(() => {
    setDeck(buildDeck(filter, oseOn, p1, p2));
    setIdx(0);
  }, [filter, oseOn, p1, p2, buildDeck]);

  const toggleOse = useCallback(() => {
    const next = !oseOn;
    setOseOn(next);
    const newFilter: FilterKey =
      !next && ["ose_all", "ose", "defi_ose"].includes(filter) ? "all" : filter;
    setFilter(newFilter);
    setDeck(buildDeck(newFilter, next, p1, p2));
    setIdx(0);
  }, [oseOn, filter, p1, p2, buildDeck]);

  const changeFilter = useCallback(
    (f: FilterKey) => {
      setFilter(f);
      setDeck(buildDeck(f, oseOn, p1, p2));
      setIdx(0);
    },
    [oseOn, p1, p2, buildDeck]
  );

  const backToSetup = useCallback(() => {
    setStarted(false);
  }, []);

  const current = idx >= 0 && idx < deck.length ? deck[idx] : null;

  return {
    p1,
    p2,
    started,
    oseOn,
    filter,
    deck,
    idx,
    current,
    startGame,
    draw,
    remix,
    toggleOse,
    changeFilter,
    backToSetup,
  };
}
