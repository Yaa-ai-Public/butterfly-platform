import React from 'react';
import { Alert, ScrollView, StyleSheet, Switch, TextInput, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';

export default function SettingsScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [aiInsightsEnabled, setAiInsightsEnabled] = React.useState(true);
  const [geminiApiKey, setGeminiApiKey] = React.useState('');
  const [selectedModel, setSelectedModel] = React.useState('gemini-1.5-flash');
  const [showApiKey, setShowApiKey] = React.useState(false);
  const [linkedInConnected, setLinkedInConnected] = React.useState(false);

  const geminiModels = [
    { id: 'gemini-1.5-flash', name: 'Gemini 1.5 Flash', description: 'Fast and efficient' },
    { id: 'gemini-1.5-pro', name: 'Gemini 1.5 Pro', description: 'Most capable model' },
    { id: 'gemini-1.0-pro', name: 'Gemini 1.0 Pro', description: 'Previous generation' },
  ];

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: () => console.log('Logout pressed') },
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action cannot be undone. Are you sure you want to delete your account?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => console.log('Delete account pressed') },
      ]
    );
  };

  const handleSaveApiKey = () => {
    if (geminiApiKey.trim()) {
      // Here you would typically save to secure storage
      Alert.alert('Success', 'API Key saved successfully!');
    } else {
      Alert.alert('Error', 'Please enter a valid API Key');
    }
  };

  const handleLinkedInConnection = () => {
    if (linkedInConnected) {
      Alert.alert(
        'Disconnect LinkedIn',
        'Are you sure you want to disconnect your LinkedIn account?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Disconnect', style: 'destructive', onPress: () => setLinkedInConnected(false) },
        ]
      );
    } else {
      // Here you would typically open LinkedIn OAuth
      Alert.alert('Connect LinkedIn', 'Opening LinkedIn to connect your account...');
      // Simulate connection
      setTimeout(() => {
        setLinkedInConnected(true);
        Alert.alert('Success', 'LinkedIn account connected successfully!');
      }, 1000);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <ThemedText type="title" style={styles.headerTitle}>
            Settings
          </ThemedText>
        </View>

        {/* AI Configuration Section */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            AI Configuration
          </ThemedText>
          
          {/* Gemini API Key */}
          <View style={styles.settingItem}>
            <IconSymbol name="key.fill" size={24} color="#6366f1" />
            <View style={styles.apiKeyContainer}>
              <ThemedText style={styles.settingText}>Gemini API Key</ThemedText>
              <View style={styles.apiKeyInputContainer}>
                <TextInput
                  style={styles.apiKeyInput}
                  value={geminiApiKey}
                  onChangeText={setGeminiApiKey}
                  placeholder="Enter your Gemini API key"
                  placeholderTextColor="#64748b"
                  secureTextEntry={!showApiKey}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity 
                  style={styles.eyeButton}
                  onPress={() => setShowApiKey(!showApiKey)}
                >
                  <IconSymbol 
                    name={showApiKey ? "eye.slash.fill" : "eye.fill"} 
                    size={20} 
                    color="#64748b" 
                  />
                </TouchableOpacity>
              </View>
              <TouchableOpacity style={styles.saveButton} onPress={handleSaveApiKey}>
                <ThemedText style={styles.saveButtonText}>Save</ThemedText>
              </TouchableOpacity>
            </View>
          </View>

          {/* Model Selection */}
          <View style={styles.settingItem}>
            <IconSymbol name="brain.head.profile" size={24} color="#8b5cf6" />
            <View style={styles.modelContainer}>
              <ThemedText style={styles.settingText}>Gemini Model</ThemedText>
              <View style={styles.modelOptions}>
                {geminiModels.map((model) => (
                  <TouchableOpacity
                    key={model.id}
                    style={[
                      styles.modelOption,
                      selectedModel === model.id && styles.modelOptionSelected
                    ]}
                    onPress={() => setSelectedModel(model.id)}
                  >
                    <ThemedText style={[
                      styles.modelName,
                      selectedModel === model.id && styles.modelNameSelected
                    ]}>
                      {model.name}
                    </ThemedText>
                    <ThemedText style={[
                      styles.modelDescription,
                      selectedModel === model.id && styles.modelDescriptionSelected
                    ]}>
                      {model.description}
                    </ThemedText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>

          {/* LinkedIn Connection */}
          <View style={styles.settingItem}>
            <IconSymbol name="link.fill" size={24} color="#06b6d4" />
            <View style={styles.linkedInContainer}>
              <ThemedText style={styles.settingText}>LinkedIn Connection</ThemedText>
              <TouchableOpacity 
                style={[
                  styles.linkedInButton,
                  linkedInConnected && styles.linkedInButtonConnected
                ]}
                onPress={handleLinkedInConnection}
              >
                <ThemedText style={styles.linkedInButtonText}>
                  {linkedInConnected ? 'Connected' : 'Connect LinkedIn'}
                </ThemedText>
                <IconSymbol 
                  name={linkedInConnected ? "checkmark.circle.fill" : "link.slash.fill"} 
                  size={20} 
                  color={linkedInConnected ? '#06b6d4' : '#64748b'} 
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Preferences Section */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Preferences
          </ThemedText>
          <View style={styles.settingItem}>
            <IconSymbol name="bell.fill" size={24} color="#6366f1" />
            <ThemedText style={styles.settingText}>Notifications</ThemedText>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#e2e8f0', true: '#6366f1' }}
              thumbColor={notificationsEnabled ? '#ffffff' : '#f4f3f4'}
            />
          </View>
          <View style={styles.settingItem}>
            <IconSymbol name="brain.head.profile" size={24} color="#06b6d4" />
            <ThemedText style={styles.settingText}>AI Insights</ThemedText>
            <Switch
              value={aiInsightsEnabled}
              onValueChange={setAiInsightsEnabled}
              trackColor={{ false: '#e2e8f0', true: '#06b6d4' }}
              thumbColor={aiInsightsEnabled ? '#ffffff' : '#f4f3f4'}
            />
          </View>
        </View>

        {/* Content Section */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Content
          </ThemedText>
          <View style={styles.settingItem}>
            <IconSymbol name="photo.fill" size={24} color="#6366f1" />
            <ThemedText style={styles.settingText}>Media Quality</ThemedText>
            <IconSymbol name="chevron.right" size={20} color="#64748b" />
          </View>
          <View style={styles.settingItem}>
            <IconSymbol name="wifi" size={24} color="#8b5cf6" />
            <ThemedText style={styles.settingText}>Data Usage</ThemedText>
            <IconSymbol name="chevron.right" size={20} color="#64748b" />
          </View>
          <View style={styles.settingItem}>
            <IconSymbol name="globe" size={24} color="#06b6d4" />
            <ThemedText style={styles.settingText}>Language</ThemedText>
            <IconSymbol name="chevron.right" size={20} color="#64748b" />
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Support
          </ThemedText>
          <View style={styles.settingItem}>
            <IconSymbol name="questionmark.circle.fill" size={24} color="#6366f1" />
            <ThemedText style={styles.settingText}>Help Center</ThemedText>
            <IconSymbol name="chevron.right" size={20} color="#64748b" />
          </View>
          <View style={styles.settingItem}>
            <IconSymbol name="envelope.fill" size={24} color="#8b5cf6" />
            <ThemedText style={styles.settingText}>Contact Support</ThemedText>
            <IconSymbol name="chevron.right" size={20} color="#64748b" />
          </View>
          <View style={styles.settingItem}>
            <IconSymbol name="star.fill" size={24} color="#f59e0b" />
            <ThemedText style={styles.settingText}>Rate App</ThemedText>
            <IconSymbol name="chevron.right" size={20} color="#64748b" />
          </View>
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Account
          </ThemedText>
          <View style={styles.settingItem}>
            <IconSymbol name="arrow.right.square.fill" size={24} color="#ef4444" />
            <ThemedText style={[styles.settingText, styles.dangerText]}>Logout</ThemedText>
            <IconSymbol name="chevron.right" size={20} color="#64748b" />
          </View>
          <View style={styles.settingItem}>
            <IconSymbol name="trash.fill" size={24} color="#ef4444" />
            <ThemedText style={[styles.settingText, styles.dangerText]}>Delete Account</ThemedText>
            <IconSymbol name="chevron.right" size={20} color="#64748b" />
          </View>
        </View>

        {/* App Info */}
        <View style={styles.appInfo}>
          <ThemedText style={styles.appVersion}>Butterfly Platform v1.0.0</ThemedText>
          <ThemedText style={styles.appTagline}>Social Media at the speed of AI</ThemedText>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 16,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(99, 102, 241, 0.05)',
    borderRadius: 12,
    marginBottom: 8,
  },
  settingText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
  },
  apiKeyContainer: {
    flex: 1,
    marginLeft: 12,
  },
  apiKeyInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 8,
    marginTop: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.2)',
  },
  apiKeyInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
    color: '#1e293b',
  },
  eyeButton: {
    padding: 4,
  },
  saveButton: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  modelContainer: {
    flex: 1,
    marginLeft: 12,
  },
  modelOptions: {
    marginTop: 8,
  },
  modelOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.2)',
  },
  modelOptionSelected: {
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderColor: '#8b5cf6',
  },
  modelName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  modelNameSelected: {
    color: '#8b5cf6',
  },
  modelDescription: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  modelDescriptionSelected: {
    color: '#8b5cf6',
  },
  dangerText: {
    color: '#ef4444',
  },
  linkedInContainer: {
    marginLeft: 12,
  },
  linkedInButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(102, 161, 166, 0.1)',
    borderRadius: 8,
    marginTop: 8,
    borderWidth: 1,
    borderColor: 'rgba(102, 161, 166, 0.2)',
  },
  linkedInButtonConnected: {
    backgroundColor: 'rgba(102, 161, 166, 0.2)',
    borderColor: '#06b6d4',
  },
  linkedInButtonText: {
    flex: 1,
    marginRight: 8,
    fontSize: 14,
    color: '#06b6d4',
  },
  appInfo: {
    alignItems: 'center',
    paddingVertical: 30,
    marginTop: 20,
  },
  appVersion: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 4,
  },
  appTagline: {
    fontSize: 12,
    opacity: 0.5,
  },
});
