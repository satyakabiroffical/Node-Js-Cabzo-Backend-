"use client";

import Choices from "choices.js";
import "choices.js/public/assets/styles/choices.min.css";
import { useEffect, useRef } from "react";

export default function ChoicesFormInput({
  value = [],
  onChange = () => {},
  options = {},
  allowInput = true,
  ...props
}) {
  const inputRef = useRef(null);
  const instanceRef = useRef(null);

  useEffect(() => {
    if (!inputRef.current) return;

    instanceRef.current = new Choices(inputRef.current, {
      removeItemButton: true,
      duplicateItemsAllowed: false,
      paste: false,
      addItems: true,
      addItemFilter: () => true, // allow typing ANYTHING
      allowHTML: false,
      ...options,
    });

    // Set initial values
    if (Array.isArray(value) && value.length > 0) {
      instanceRef.current.setValue(value.map((v) => ({ value: v, label: v })));
    }

    const handleChange = () => {
      const items = instanceRef.current.getValue(true);
      onChange(items);
    };

    inputRef.current.addEventListener("change", handleChange);

    return () => {
      if (instanceRef.current) instanceRef.current.destroy();
    };
  }, []);

  // When RHF updates the value (edit/reset)
  useEffect(() => {
    if (!instanceRef.current) return;

    // Clear old entries
    instanceRef.current.clearStore();
    instanceRef.current.removeActiveItems();

    // Re-add value without blocking new input
    if (value && Array.isArray(value)) {
      value.forEach((v) => {
        instanceRef.current._addItem({
          value: v,
          label: v,
        });
      });
    }
  }, [value]);

  return <input ref={inputRef} type="text" {...props} />;
}
