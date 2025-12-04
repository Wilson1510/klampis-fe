'use client';

import { useState, useEffect } from 'react';
import { SKU } from '@/types';

interface SKUSelectorProps {
  skus: SKU[];
  onSelect: (sku: SKU) => void;
}

export function SKUSelector({ skus, onSelect }: SKUSelectorProps) {
  // Extract unique attribute keys
  const attributeKeys = Array.from(
    new Set(skus.flatMap(sku => Object.keys(sku.attributes)))
  );

  // Initialize selected attributes
  const [selectedAttributes, setSelectedAttributes] = useState<Record<string, string>>({});

  // Set initial values from first SKU
  useEffect(() => {
    if (skus.length > 0 && Object.keys(selectedAttributes).length === 0) {
      const initial: Record<string, string> = {};
      attributeKeys.forEach(key => {
        const firstValue = skus[0].attributes[key];
        if (firstValue) {
          initial[key] = firstValue;
        }
      });
      setSelectedAttributes(initial);
    }
  }, [skus, attributeKeys, selectedAttributes]);

  // Find matching SKU based on selected attributes
  const selectedSKU = skus.find(sku => {
    return attributeKeys.every(key => {
      return sku.attributes[key] === selectedAttributes[key];
    });
  });

  // Notify parent when SKU changes
  useEffect(() => {
    if (selectedSKU) {
      onSelect(selectedSKU);
    }
  }, [selectedSKU, onSelect]);

  // Get available values for an attribute
  const getAvailableValues = (attributeKey: string): string[] => {
    const values = new Set(
      skus
        .filter(sku => sku.attributes[attributeKey])
        .map(sku => sku.attributes[attributeKey])
    );
    return Array.from(values);
  };

  const handleAttributeChange = (key: string, value: string) => {
    setSelectedAttributes(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  if (skus.length === 0) return null;

  return (
    <div className="space-y-4">
      {attributeKeys.map(key => {
        const values = getAvailableValues(key);
        if (values.length <= 1) return null;

        return (
          <div key={key}>
            <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
              {key}
            </label>
            <select
              value={selectedAttributes[key] || ''}
              onChange={(e) => handleAttributeChange(key, e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {values.map(value => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </div>
        );
      })}

      {selectedSKU && (
        <div className="text-sm text-gray-600">
          <p>SKU: {selectedSKU.sku_code}</p>
          <p>Stok: {selectedSKU.stock > 0 ? `${selectedSKU.stock} tersedia` : 'Habis'}</p>
        </div>
      )}
    </div>
  );
}

