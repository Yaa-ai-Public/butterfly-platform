import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';

export default function DashboardScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <ThemedText type="title" style={styles.headerTitle}>
            Dashboard
          </ThemedText>
          <ThemedText style={styles.headerSubtitle}>
            Welcome to your social media hub
          </ThemedText>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <IconSymbol name="person.2.fill" size={24} color="#6366f1" />
            <ThemedText type="subtitle" style={styles.statNumber}>
              1,234
            </ThemedText>
            <ThemedText style={styles.statLabel}>Followers</ThemedText>
          </View>
          
          <View style={styles.statCard}>
            <IconSymbol name="heart.fill" size={24} color="#8b5cf6" />
            <ThemedText type="subtitle" style={styles.statNumber}>
              5,678
            </ThemedText>
            <ThemedText style={styles.statLabel}>Likes</ThemedText>
          </View>
          
          <View style={styles.statCard}>
            <IconSymbol name="message.fill" size={24} color="#06b6d4" />
            <ThemedText type="subtitle" style={styles.statNumber}>
              890
            </ThemedText>
            <ThemedText style={styles.statLabel}>Comments</ThemedText>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Quick Actions
          </ThemedText>
          <View style={styles.actionButtons}>
            <View style={styles.actionButton}>
              <IconSymbol name="plus.circle.fill" size={32} color="#6366f1" />
              <ThemedText style={styles.actionText}>New Post</ThemedText>
            </View>
            <View style={styles.actionButton}>
              <IconSymbol name="camera.fill" size={32} color="#8b5cf6" />
              <ThemedText style={styles.actionText}>Story</ThemedText>
            </View>
            <View style={styles.actionButton}>
              <IconSymbol name="video.fill" size={32} color="#06b6d4" />
              <ThemedText style={styles.actionText}>Live</ThemedText>
            </View>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Recent Activity
          </ThemedText>
          <View style={styles.activityItem}>
            <IconSymbol name="heart.fill" size={20} color="#ef4444" />
            <ThemedText style={styles.activityText}>
              <ThemedText type="defaultSemiBold">John Doe</ThemedText> liked your post
            </ThemedText>
            <ThemedText style={styles.activityTime}>2m ago</ThemedText>
          </View>
          <View style={styles.activityItem}>
            <IconSymbol name="message.fill" size={20} color="#6366f1" />
            <ThemedText style={styles.activityText}>
              <ThemedText type="defaultSemiBold">Jane Smith</ThemedText> commented on your photo
            </ThemedText>
            <ThemedText style={styles.activityTime}>15m ago</ThemedText>
          </View>
          <View style={styles.activityItem}>
            <IconSymbol name="person.badge.plus.fill" size={20} color="#10b981" />
            <ThemedText style={styles.activityText}>
              <ThemedText type="defaultSemiBold">Mike Johnson</ThemedText> started following you
            </ThemedText>
            <ThemedText style={styles.activityTime}>1h ago</ThemedText>
          </View>
        </View>

        {/* AI Insights */}
        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            AI Insights
          </ThemedText>
          <View style={styles.insightCard}>
            <IconSymbol name="brain.head.profile" size={24} color="#6366f1" />
            <View style={styles.insightContent}>
              <ThemedText type="defaultSemiBold" style={styles.insightTitle}>
                Best Posting Time
              </ThemedText>
              <ThemedText style={styles.insightText}>
                Your audience is most active between 7-9 PM. Consider scheduling posts during this time.
              </ThemedText>
            </View>
          </View>
          <View style={styles.insightCard}>
            <IconSymbol name="chart.line.uptrend.xyaxis" size={24} color="#8b5cf6" />
            <View style={styles.insightContent}>
              <ThemedText type="defaultSemiBold" style={styles.insightTitle}>
                Engagement Trend
              </ThemedText>
              <ThemedText style={styles.insightText}>
                Your engagement rate increased by 15% this week compared to last week.
              </ThemedText>
            </View>
          </View>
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
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'rgba(99, 102, 241, 0.05)',
    borderRadius: 12,
    minWidth: 80,
  },
  actionText: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '500',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  activityText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
  },
  activityTime: {
    fontSize: 12,
    opacity: 0.6,
  },
  insightCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(139, 92, 246, 0.05)',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  insightContent: {
    flex: 1,
    marginLeft: 12,
  },
  insightTitle: {
    fontSize: 16,
    marginBottom: 4,
  },
  insightText: {
    fontSize: 14,
    opacity: 0.8,
    lineHeight: 20,
  },
});
