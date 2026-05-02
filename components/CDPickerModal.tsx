import React from 'react';
import { FlatList, Modal, Text, TouchableOpacity, View } from 'react-native';
import { sharedStyles } from '../constants/styles';
import { colors } from '../constants/theme';
import { CD } from '../constants/types';

interface CDPickerModalProps {
  visible: boolean;
  availableForBorrow: CD[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  onClose: () => void;
}

export default function CDPickerModal({
  visible,
  availableForBorrow,
  selectedId,
  onSelect,
  onClose,
}: CDPickerModalProps) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity style={sharedStyles.modalOverlay} activeOpacity={1} onPress={onClose}>
        <View style={sharedStyles.modalSheet}>
          <Text style={sharedStyles.modalTitle}>Select a CD</Text>
          <Text style={sharedStyles.modalSub}>Only showing available copies</Text>
          <View style={sharedStyles.divider} />
          {availableForBorrow.length === 0 ? (
            <Text style={[sharedStyles.emptyText, { textAlign: 'center', padding: 20 }]}>
              No CDs available
            </Text>
          ) : (
            <FlatList
              data={availableForBorrow}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    sharedStyles.pickerItem,
                    selectedId === item.id && sharedStyles.pickerItemSelected,
                  ]}
                  onPress={() => {
                    onSelect(item.id);
                    onClose();
                  }}
                  activeOpacity={0.8}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={sharedStyles.pickerItemTitle}>{item.title}</Text>
                    <Text style={sharedStyles.pickerItemSub}>{item.artist}</Text>
                  </View>
                  <View style={[sharedStyles.chip, sharedStyles.chipGreen]}>
                    <Text style={[sharedStyles.chipText, { color: colors.green }]}>
                      {item.available} left
                    </Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          )}
          <TouchableOpacity
            style={[sharedStyles.btn, sharedStyles.btnCancel, { marginTop: 12 }]}
            onPress={onClose}
            activeOpacity={0.85}
          >
            <Text style={sharedStyles.btnCancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
}