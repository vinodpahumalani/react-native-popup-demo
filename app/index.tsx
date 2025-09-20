import { Feather, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
  ColorValue,
  Dimensions,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View
} from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';

const { width: SCREEN_WIDTH} = Dimensions.get('window');
const MODAL_WIDTH = Math.min(SCREEN_WIDTH * 0.7, 320);

interface ReportSuccessModalProps {
  visible: boolean;
  onClose: () => void;
  onPreview: () => void;
  onContinueEditing: () => void;
  onShare: () => void;
  onDownload: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const AnimatedText = Animated.createAnimatedComponent(Text);

const ReportSuccessModal: React.FC<ReportSuccessModalProps> = ({ visible, onClose, onPreview, onContinueEditing, onShare, onDownload }) => {
  const [linearGradientColors, setLinearGradientColors] = useState<[ColorValue, ColorValue]>(['rgba(23, 124, 248, 0.8)', 'rgba(1, 96, 249, 0.8)']);
  const [onHoverColorContinue, setOnHoverColorContinue] = useState('#3b4a5eff');
  const [onHoverColorDownload, setOnHoverColorDownload] = useState('#1f2d3fff');
  const [onHoverColorShare, setOnHoverColorShare] = useState('#1f2d3fff');

  return (
    <Modal
      transparent
      visible={visible}
      onRequestClose={onClose}
      statusBarTranslucent
      animationType="fade"
    >
      <View style={styles.modalOverlay}>
        <LinearGradient
          colors={['#2b3445ff', '#10192b']}
          style={styles.modalContainer}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {/* Close Button */}
          <Pressable style={styles.closeButton} onPress={onClose}>
            <Ionicons name="close" size={12} color="#6B7280" />
          </Pressable>

          {/* Success Icon */}
          <Animated.View entering={ZoomIn.delay(100).duration(200)} style={styles.successIconContainer}>
            <View
              style={styles.successIconGradient}
            >
              <Feather name="check-circle" size={18} color="#21a167" />
            </View>
          </Animated.View>

          {/* Title */}
          <AnimatedText entering={FadeInDown.delay(200).duration(200)} style={styles.title}>Report Submitted Successfully</AnimatedText>

          {/* Subtitle */}
          <AnimatedText entering={FadeInDown.delay(300).duration(200)} style={styles.subtitle}>
              Your report has been processed and is ready for review
          </AnimatedText>

          {/* Report Info Card */}
          <Animated.View entering={FadeInDown.delay(400).duration(200)} style={styles.reportCard}>
            <View style={styles.reportIconContainer}>
              <Ionicons name="document-text-outline" size={14} color="#60A5FA" />
            </View>
            <View style={styles.reportDetails}>
              <Text style={styles.reportTitle}>
                Daily Report - Marine Armor 700 - 9/19/2025
              </Text>
              <Text style={styles.reportInfo}>Daily Report BGK-4660</Text>
              <Text style={styles.reportDate}>Marine Armor 700</Text>
              <Text style={styles.reportTime}>Submitted at 08:52 AM</Text>
            </View>
          </Animated.View>

          {/* Preview PDF Button */}
          <AnimatedPressable entering={FadeInDown.delay(500).duration(200)} style={styles.previewButton} onPress={onPreview} onHoverIn={() => setLinearGradientColors(['rgba(23, 124, 248, 1)', 'rgba(1, 96, 249, 1)'])} onHoverOut={() => setLinearGradientColors(['rgba(23, 124, 248, 0.8)', 'rgba(1, 96, 249, 0.8)'])}>
            <LinearGradient
              colors={linearGradientColors}
              style={styles.previewButtonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="document-text-outline" size={14} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.previewButtonText}>Preview PDF Report</Text>
            </LinearGradient>
          </AnimatedPressable>

          {/* Continue Editing Button */}
          <AnimatedPressable entering={FadeInDown.delay(550).duration(200)} style={{...styles.continueButton, backgroundColor: onHoverColorContinue}} onPress={onContinueEditing} onHoverIn={() => setOnHoverColorContinue('#425166ff')} onHoverOut={() => setOnHoverColorContinue('#3b4a5eff')} >
            <Feather name="edit-3" size={14} color={styles.continueButtonText.color} style={{ marginRight: 8 }} />
            <Text style={styles.continueButtonText}>Continue Editing</Text>
          </AnimatedPressable>

          {/* Bottom Actions */}
          <Animated.View entering={FadeInDown.delay(600).duration(200)} style={styles.bottomActions}>
            <Pressable onPress={onDownload} style={{...styles.actionButton, backgroundColor: onHoverColorDownload}}  onHoverIn={() => setOnHoverColorDownload('rgba(51, 65, 85, 1)')} onHoverOut={() => setOnHoverColorDownload('#1f2d3fff')}>
              <Feather name="download" size={12} color="#9CA3AF" />
              <Text style={styles.actionText}>Download</Text>
            </Pressable>
            <View style={{ width: 12 }} /> {/* Spacer */}
            <Pressable onPress={onShare} style={{...styles.actionButton, backgroundColor: onHoverColorShare}}  onHoverIn={() => setOnHoverColorShare('rgba(51, 65, 85, 1)')} onHoverOut={() => setOnHoverColorShare('#1f2d3fff')}>
              <Ionicons name="share-social-outline" size={12} color="#9CA3AF" />
              <Text style={styles.actionText}>Share</Text>
            </Pressable>
          </Animated.View>

          {/* Divider Line */}
          <View style={styles.divider} />
          <Text style={styles.reportStatusText}>
            Report status updated * Quality assurance team notified
          </Text>
      </LinearGradient>
    </View>
  </Modal>
);
};

export const ExampleUsage = () => {
  const [modalVisible, setModalVisible] = useState(false);

  const handlePreview = () => {
    console.log('Preview PDF');
  };

  const handleContinueEditing = () => {
    console.log('Continue Editing');
    setModalVisible(false);
  };

  const handleShare = () => {
    console.log('Share');
  };

  const handleDownload = () => {
    console.log('Download');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white' }}>
      <Pressable
        style={{
          backgroundColor: '#3B82F6',
          paddingHorizontal: 32,
          paddingVertical: 16,
          borderRadius: 10,
        }}
        onPress={() => setModalVisible(true)}
      >
        <Text style={{ color: '#FFFFFF', fontSize: 17, fontWeight: '600' }}>
          Open Success Modal
        </Text>
      </Pressable>

      <ReportSuccessModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onPreview={handlePreview}
        onContinueEditing={handleContinueEditing}
        onShare={handleShare}
        onDownload={handleDownload}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: '#5b5d5e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: MODAL_WIDTH,
    backgroundColor: '#10192b',
    borderRadius: 14,
    paddingTop: 20,
    paddingHorizontal: 18,
    paddingBottom: 0,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 20,
    },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 24,
  },
  closeButton: {
    position: 'absolute',
    right: 20,
    top: 20,
    zIndex: 1,
  },
  successIconContainer: {
    marginBottom: 14,
  },
  successIconGradient: {
    display: 'flex',
    width: 42,
    height: 42,
    borderRadius: 12,
    borderColor: 'rgba(63, 156, 107, 0.9)',
    borderWidth: 1,
    backgroundColor: 'rgba(93, 96, 95, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
   
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 10,
    fontWeight: '500',
    color: '#a5b3c6ff',
    textAlign: 'center',
    marginBottom: 14,
    lineHeight: 22,
  },
  reportCard: {
    width: '100%',
    backgroundColor: 'rgba(91, 162, 249, 0.03)',
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#475569',
  },
  reportIconContainer: {
    width: 30,
    height: 30,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(96, 165, 250, 0.35)',
    backgroundColor: 'rgba(96, 165, 250, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  reportDetails: {
    flex: 1,
  },
  reportTitle: {
    fontSize: 9,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  reportInfo: {
    fontSize: 9,
    color: '#94A3B8',
    marginBottom: 3,
  },
  reportDate: {
    fontSize: 9,
    color: '#94A3B8',
    marginBottom: 3,
  },
  reportTime: {
    fontSize: 9,
    color: '#10B981',
    fontWeight: '600',
  },
  previewButton: {
    width: '100%',
    marginBottom: 10,
  },
  previewButtonGradient: {
    paddingVertical: 10,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#3B82F6',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  previewButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  continueButton: {
    width: '100%',
    backgroundColor: 'rgba(51, 65, 85, 1)',
    paddingVertical: 11,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#475569',
  },
  continueButtonText: {
    color: '#CBD5E1',
    fontSize: 11,
    fontWeight: '500',
  },
  divider: {
    width: MODAL_WIDTH,
    height: 1,
    backgroundColor: '#334155'
  },
  bottomActions: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    width: '100%',
    paddingBottom: 10,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    flex: 2,
    justifyContent: 'center',
    width: '100%',
    backgroundColor: '#1f2d3fff',
    paddingVertical: 8,
    borderRadius: 6,
    marginVertical: 2,
    borderWidth: 1,
    borderColor: '#475569',
  },
  actionText: {
    color: '#94A3B8',
    fontSize: 10,
    marginLeft: 8,
    fontWeight: '500',
  },
  reportStatusText: {
    color: '#94A3B8',
    fontSize: 8,
    marginLeft: 8,
    fontWeight: '500',
    padding: 16,
    textAlign: 'center',
    marginBottom: 8,
  }
});

export default ExampleUsage;