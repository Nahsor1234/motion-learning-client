import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Animated,
  Easing,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  Chip,
  Surface,
  TextInput,
  Button,
  FAB,
} from 'react-native-paper';
import { useThemeStore } from '../../stores/themeStore';
import { spacing, radius, typography, touchTarget, motion, elevation } from '../../theme';
import { MaterialCommunityIcons } from 'react-native-vector-icons/MaterialCommunityIcons';

interface Note {
  id: string;
  title: string;
  content: string;
  subject: string;
  topic: string;
  createdAt: string;
  updatedAt: string;
}

const MyNotesScreen: React.FC = () => {
  const { colors } = useThemeStore();
  const [animValue] = useState(new Animated.Value(0));
  const [notes, setNotes] = useState<Note[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddNote, setShowAddNote] = useState(false);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [newNoteSubject, setNewNoteSubject] = useState('Physics');

  const mockNotes: Note[] = [
    { id: '1', title: 'Mechanics - Important Formulas', content: 'F = ma, v = u + at, s = ut + 1/2 at²...', subject: 'Physics', topic: 'Mechanics', createdAt: '2026-12-01', updatedAt: '2026-12-10' },
    { id: '2', title: 'Organic Chemistry - Name Reactions', content: 'Aldol condensation, Cannizzaro reaction...', subject: 'Chemistry', topic: 'Organic', createdAt: '2026-11-28', updatedAt: '2026-12-05' },
    { id: '3', title: 'Calculus - Integration Techniques', content: 'By parts, substitution, partial fractions...', subject: 'Mathematics', topic: 'Calculus', createdAt: '2026-11-25', updatedAt: '2026-11-25' },
  ];

  useEffect(() => {
    setNotes(mockNotes);
    Animated.timing(animValue, {
      toValue: 1,
      duration: motion.slow,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.topic.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const subjectColors = {
    Physics: '#4A7C1E',
    Chemistry: '#3E6B7C',
    Mathematics: '#7C6A1E',
  };

  const handleAddNote = () => {
    if (!newNoteTitle.trim() || !newNoteContent.trim()) return;
    const newNote: Note = {
      id: Date.now().toString(),
      title: newNoteTitle,
      content: newNoteContent,
      subject: newNoteSubject,
      topic: '',
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setNotes([newNote, ...notes]);
    setShowAddNote(false);
    setNewNoteTitle('');
    setNewNoteContent('');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Surface
        style={{
          padding: spacing.lg,
          paddingTop: spacing.xl,
          backgroundColor: colors.surface,
          borderBottomWidth: 1,
          borderBottomColor: colors.outlineVariant,
          ...elevation.level1,
        }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md }}>
          <Title style={{ color: colors.text, ...typography.headlineMedium }}>My Notes</Title>
          <FAB
            small
            icon="plus"
            onPress={() => setShowAddNote(true)}
            style={{ backgroundColor: colors.primary }}
          />
        </View>

        <TextInput
          mode="outlined"
          placeholder="Search notes..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={{ marginBottom: spacing.md }}
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.sm }}>
          {['All', 'Physics', 'Chemistry', 'Mathematics'].map((sub) => (
            <Chip
              key={sub}
              mode="filter"
              selected={newNoteSubject === sub || (sub === 'All' && !newNoteSubject)}
              onPress={() => setNewNoteSubject(sub === 'All' ? 'Physics' : sub)}
              style={{ marginRight: spacing.xs }}
            >
              {sub}
            </Chip>
          ))}
        </ScrollView>
      </Surface>

      {showAddNote && (
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: spacing.lg, zIndex: 100 }}>
          <Card style={{ marginHorizontal: spacing.md, maxHeight: '80%', borderRadius: radius.xl }}>
            <View style={{ padding: spacing.lg, gap: spacing.md }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Title style={{ color: colors.text }}>New Note</Title>
                <TouchableOpacity onPress={() => setShowAddNote(false)}>
                  <MaterialCommunityIcons name="close" size={28} color={colors.text} />
                </TouchableOpacity>
              </View>
              <TextInput
                mode="outlined"
                label="Title"
                value={newNoteTitle}
                onChangeText={setNewNoteTitle}
                style={{ marginBottom: spacing.md }}
              />
              <TextInput
                mode="outlined"
                label="Content"
                value={newNoteContent}
                onChangeText={setNewNoteContent}
                multiline
                style={{ minHeight: 120, marginBottom: spacing.md }}
              />
              <TextInput
                mode="outlined"
                label="Subject"
                value={newNoteSubject}
                onChangeText={setNewNoteSubject}
                style={{ marginBottom: spacing.md }}
              />
              <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: spacing.sm }}>
                <Button mode="text" onPress={() => setShowAddNote(false)}>
                  Cancel
                </Button>
                <Button mode="contained" onPress={handleAddNote} buttonStyle={{ backgroundColor: colors.primary }}>
                  Save
                </Button>
              </View>
            </View>
          </Card>
        </View>
      )}

      <ScrollView
        contentContainerStyle={{
          padding: spacing.md,
          paddingBottom: spacing.xxxl,
        }}
      >
        <Animated.View
          style={{
            opacity: animValue,
            transform: [{ translateY: animValue.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }],
          }}
        >
          {filteredNotes.length === 0 ? (
            <View style={{ padding: spacing.xxxl, alignItems: 'center', gap: spacing.md }}>
              <MaterialCommunityIcons name="note-outline" size={48} color={colors.textTertiary} />
              <Text style={{ ...typography.headlineSmall, color: colors.text }}>No notes found</Text>
              <Text style={{ ...typography.bodyMedium, color: colors.textSecondary, textAlign: 'center' }}>
                {searchQuery ? 'Try a different search term' : 'Create your first note with the + button'}
              </Text>
            </View>
          ) : (
            filteredNotes.map((note) => {
              const subColor = subjectColors[note.subject as keyof typeof subjectColors] || colors.primary;
              return (
                <Card key={note.id} style={{ marginBottom: spacing.md, ...elevation.level1 }}>
                  <View style={{ padding: spacing.md, gap: spacing.md }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <View style={{ flex: 1, gap: spacing.xs }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                          <Chip
                            mode="assist"
                            style={{ backgroundColor: subColor + '15', height: 24 }}
                            textStyle={{ color: subColor }}
                          >
                            {note.subject}
                          </Chip>
                          {note.topic && (
                            <Chip
                              mode="assist"
                              style={{ backgroundColor: colors.surfaceContainer, height: 24 }}
                              textStyle={{ color: colors.textSecondary }}
                            >
                              {note.topic}
                            </Chip>
                          )}
                        </View>
                        <Text style={{ ...typography.titleMedium, color: colors.text, fontWeight: '600' }}>{note.title}</Text>
                        <Text style={{ ...typography.bodySmall, color: colors.textSecondary }}>
                          Updated {note.updatedAt}
                        </Text>
                      </View>
                    </View>
                    <Text style={{ ...typography.bodyMedium, color: colors.textSecondary, lineHeight: 22 }}>
                      {note.content.length > 150 ? note.content.slice(0, 150) + '...' : note.content}
                    </Text>
                    <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: spacing.sm, marginTop: spacing.sm, paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.outlineVariant }}>
                      <Button mode="text" onPress={() => {}}>
                        <MaterialCommunityIcons name="pencil" size={18} color={colors.primary} />
                      </Button>
                      <Button mode="text" onPress={() => {}}>
                        <MaterialCommunityIcons name="delete" size={18} color={colors.error} />
                      </Button>
                    </View>
                  </View>
                </Card>
              );
            })
          )}
        </Animated.View>
      </ScrollView>
    </View>
  );
};

export default MyNotesScreen;