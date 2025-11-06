import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Tab() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        
        {/* Заголовок */}
        <View style={styles.header}>
          <Text style={styles.headerText}>5 книжных новинок октября</Text>
        </View>

        {/* Основной контент с Flexbox */}
        <View style={styles.mainContent}>
          
          {/* Левая колонка - книга */}
          <View style={styles.bookContainer}>
            <View style={styles.bookCover}>
              <Text style={styles.bookCoverText}>Обложка книги</Text>
            </View>
            <Text style={styles.bookTitle}>«Кадиш сотн»</Text>
            <Text style={styles.bookAuthor}>Натан Ингландер</Text>
            <Text style={styles.bookPublisher}>Издательство «Книжники»</Text>
          </View>

          {/* Правая колонка - описание */}
          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionText}>
              Ироничная нервная проза Натана Ингландера, две личные истории культурной 
              идентичности Саид, репортаж британской журналистки о будущем человечества, 
              дебютный роман Орхана Вукина и журналистские расследования о создании «Москва». 
              В начале подборки рассказывает о главных захватывающих книжных новинках, 
              которые достойны того, чтобы появиться на ваших полках.
            </Text>
            
            {/* Дополнительные книги в виде карточек */}
            <View style={styles.booksGrid}>
              
              <View style={styles.bookCard}>
                <View style={[styles.smallBookCover, {backgroundColor: '#FF6B6B'}]} />
                <Text style={styles.cardTitle}>Книга 2</Text>
                <Text style={styles.cardAuthor}>Автор 2</Text>
              </View>

              <View style={styles.bookCard}>
                <View style={[styles.smallBookCover, {backgroundColor: '#4ECDC4'}]} />
                <Text style={styles.cardTitle}>Книга 3</Text>
                <Text style={styles.cardAuthor}>Автор 3</Text>
              </View>

              <View style={styles.bookCard}>
                <View style={[styles.smallBookCover, {backgroundColor: '#45B7D1'}]} />
                <Text style={styles.cardTitle}>Книга 4</Text>
                <Text style={styles.cardAuthor}>Автор 4</Text>
              </View>

              <View style={styles.bookCard}>
                <View style={[styles.smallBookCover, {backgroundColor: '#96CEB4'}]} />
                <Text style={styles.cardTitle}>Книга 5</Text>
                <Text style={styles.cardAuthor}>Автор 5</Text>
              </View>

            </View>
          </View>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#2C3E50',
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  mainContent: {
    flex: 1,
    flexDirection: 'row',
    padding: 16,
  },
  bookContainer: {
    flex: 1,
    marginRight: 16,
    alignItems: 'center',
  },
  bookCover: {
    width: 120,
    height: 180,
    backgroundColor: '#E74C3C',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginBottom: 12,
  },
  bookCoverText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 8,
  },
  bookTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  bookAuthor: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 4,
  },
  bookPublisher: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  descriptionContainer: {
    flex: 2,
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
    textAlign: 'justify',
    marginBottom: 20,
  },
  booksGrid: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  bookCard: {
    width: '48%',
    marginBottom: 16,
    alignItems: 'center',
  },
  smallBookCover: {
    width: 60,
    height: 90,
    borderRadius: 4,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 2,
  },
  cardAuthor: {
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
  },
});