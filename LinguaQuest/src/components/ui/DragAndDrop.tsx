import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface DraggableItem {
  id: string;
  text: string;
  sourceZone: string;
}

interface DropZone {
  id: string;
  label: string;
}

interface DragAndDropProps {
  items: DraggableItem[];
  dropZones: DropZone[];
  onDrop: (itemId: string, targetZoneId: string) => void;
  onComplete: (isCorrect: boolean) => void;
}

const DragAndDrop: React.FC<DragAndDropProps> = ({ 
  items, 
  dropZones, 
  onDrop,
  onComplete
}) => {
  const [draggedItem, setDraggedItem] = useState<DraggableItem | null>(null);
  const [droppedItems, setDroppedItems] = useState<Record<string, string[]>>({});
  const [isCompleted, setIsCompleted] = useState(false);
  
  const handleDragStart = (item: DraggableItem) => {
    setDraggedItem(item);
  };
  
  const handleDrop = (zoneId: string) => {
    if (draggedItem) {
      // Add item to dropped items for this zone
      const newDroppedItems = { ...droppedItems };
      if (!newDroppedItems[zoneId]) {
        newDroppedItems[zoneId] = [];
      }
      newDroppedItems[zoneId].push(draggedItem.id);
      setDroppedItems(newDroppedItems);
      
      // Notify parent of drop
      onDrop(draggedItem.id, zoneId);
      
      // Clear dragged item
      setDraggedItem(null);
    }
  };
  
  const handleComplete = () => {
    // In a real implementation, we would check if all items are correctly placed
    // For now, we'll just mark as completed
    setIsCompleted(true);
    onComplete(true);
  };
  
  const renderDropZone = (zone: DropZone) => {
    const itemsInZone = droppedItems[zone.id] || [];
    const zoneItems = items.filter(item => itemsInZone.includes(item.id));
    
    return (
      <View 
        key={zone.id} 
        style={styles.dropZone}
        onLayout={() => {}} // Required for drop zone detection in real implementation
      >
        <Text style={styles.dropZoneLabel}>{zone.label}</Text>
        <View style={styles.droppedItemsContainer}>
          {zoneItems.map(item => (
            <View key={item.id} style={styles.droppedItem}>
              <Text style={styles.droppedItemText}>{item.text}</Text>
            </View>
          ))}
        </View>
      </View>
    );
  };
  
  const renderDraggableItem = (item: DraggableItem) => {
    // Check if item has been dropped
    const isDropped = Object.values(droppedItems).some(zoneItems => 
      zoneItems.includes(item.id)
    );
    
    if (isDropped) return null;
    
    return (
      <TouchableOpacity
        key={item.id}
        style={styles.draggableItem}
        onPressIn={() => handleDragStart(item)}
      >
        <Text style={styles.draggableItemText}>{item.text}</Text>
      </TouchableOpacity>
    );
  };
  
  return (
    <View style={styles.container}>
      <View style={styles.dropZonesContainer}>
        {dropZones.map(renderDropZone)}
      </View>
      
      <View style={styles.draggableItemsContainer}>
        {items.map(renderDraggableItem)}
      </View>
      
      {!isCompleted && (
        <TouchableOpacity 
          style={styles.completeButton} 
          onPress={handleComplete}
        >
          <Text style={styles.completeButtonText}>Check Answer</Text>
        </TouchableOpacity>
      )}
      
      {isCompleted && (
        <View style={styles.feedbackContainer}>
          <Text style={styles.correctText}>✓ Correct!</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginVertical: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  dropZonesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  dropZone: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 15,
    marginHorizontal: 5,
    minHeight: 100,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    alignItems: 'center',
  },
  dropZoneLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  droppedItemsContainer: {
    width: '100%',
  },
  droppedItem: {
    backgroundColor: '#E3F2FD',
    borderRadius: 6,
    padding: 8,
    marginVertical: 3,
  },
  droppedItemText: {
    fontSize: 14,
    color: '#2196F3',
    textAlign: 'center',
  },
  draggableItemsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginVertical: 20,
  },
  draggableItem: {
    backgroundColor: '#2196F3',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 15,
    margin: 5,
    elevation: 2,
  },
  draggableItemText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  completeButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 20,
  },
  completeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  feedbackContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  correctText: {
    fontSize: 18,
    color: '#4CAF50',
    fontWeight: '600',
  },
});

export default DragAndDrop;