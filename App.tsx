import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';

// Type definitions
interface Course {
  id: number;
  title: string;
  description: string;
  price: number;
}

interface ContactFormData {
  name: string;
  email: string;
  cellNo: string;
  description: string;
}

type CartItem = Course;

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [contactForm, setContactForm] = useState<ContactFormData>({
    name: '',
    email: '',
    cellNo: '',
    description: ''
  });

  const courses: Course[] = [
    { id: 1, title: 'Cleaning training', description: 'Learn essential cleaning skills', price: 500 },
    { id: 2, title: 'Gardening training', description: 'Learn gardening skills', price: 800 },
    { id: 3, title: 'Cooking training', description: 'Learn cooking skills', price: 600 },
    { id: 4, title: 'Carpentry training', description: 'Learn carpentry skills', price: 900 },
  ];

  const toggleCourseInCart = (course: Course): void => {
    const isInCart = cart.some((item: CartItem) => item.id === course.id);
    if (isInCart) {
      setCart(prevCart => prevCart.filter(item => item.id !== course.id));
    } else {
      setCart(prevCart => [...prevCart, course]);
    }
  };

  const calculateTotal = (): number => {
    return cart.reduce((total: number, item: CartItem) => total + item.price, 0);
  };

  const handleContactSubmit = (): void => {
    console.log('Contact form submitted:', contactForm);
    alert('Thank you for your message! We will get back to you soon.');
    setContactForm({ name: '', email: '', cellNo: '', description: '' });
  };

  const handleInputChange = (field: keyof ContactFormData, value: string): void => {
    setContactForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const isCourseInCart = (courseId: number): boolean => {
    return cart.some(item => item.id === courseId);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>EMPN</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContent}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>EMPOWERING THE NATION THROUGH SKILLS</Text>
        </View>

        {/* New Courses Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}></Text>
          <View style={styles.aboutCard}>
            <Text style={styles.aboutTitle}>ABOUT</Text>
            <Text style={styles.aboutText}>
              THE ORGANIZATION IS TO SUPPORT YOUR SUPPLIES AND REALIZE YOU'RE STANDING AT THE BEST.
            </Text>
            <TouchableOpacity style={styles.readMoreButton}>
              <Text style={styles.readMoreText}>READ MORE...</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Features  */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>FEATURES</Text>
          <View style={styles.featuresRow}>
            <Text style={styles.featureItem}>EQUALITY</Text>
            <Text style={styles.featureItem}>FREEDOM</Text>
          </View>
          <View style={styles.featuresRow}>
            <Text style={styles.featureItem}>LEADERSHIP</Text>
            <Text style={styles.featureItem}>GROWTH</Text>
          </View>
          <View style={styles.featuresRow}>
            <Text style={styles.featureItem}>UNITY</Text>
            <Text style={styles.featureItem}>ETHNICITY</Text>
          </View>
          <View style={styles.featuresRow}>
            <Text style={styles.featureItem}>NATION BUILDING</Text>
          </View>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionText}>
            WE ARE A ORGANIZATION THAT IS SET FOR BUILDING THE NATION AND EMOWERING IT 
            OUR AIMS ARE TO DROP UNEMPLOYMENT RATES AND INCREASE THE CHANCES OF PEOPLE GETTING EMPLOYED.
            WE AIM TO PROVIDE A CHANCE FOR THOSE STRUGGLING OR IN NEED OF SKILLS.
          </Text>
        </View>

        {/* Peter's Vision */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>EMPN VISION</Text>
          <Text style={styles.sectionText}>
            To better the nation and make enviroments better aswell 
            as create a platform where people can add to their skills  
          </Text>T
          <TouchableOpacity style={styles.readMoreButton}>
            <Text style={styles.readMoreText}>READ MORE...</Text>
          </TouchableOpacity>
        </View>

        {/* Services Offered */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>SERVICES OFFERED</Text>
          <Text style={styles.sectionText}>
            The services we offer will help the nation evolve and grow 
          </Text>
          <TouchableOpacity style={styles.readMoreButton}>
            <Text style={styles.readMoreText}>READ MORE...</Text>
          </TouchableOpacity>
        </View>

        {/* Talk to Us */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>TALK TO US</Text>
          <Text style={styles.sectionText}>
            The most important and important work is to make sure that the company will 
            be able to meet its needs and deliver a better understanding of the business.
          </Text>
        </View>

        {/* Courses Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>AVAILABLE COURSES</Text>
          <View style={styles.coursesGrid}>
            {courses.map((course: Course) => (
              <View key={course.id} style={styles.courseCard}>
                <Text style={styles.courseTitle}>{course.title}</Text>
                <Text style={styles.courseDescription}>{course.description}</Text>
                <View style={styles.courseFooter}>
                  <Text style={styles.coursePrice}>R{course.price}</Text>
                  <TouchableOpacity 
                    style={[
                      styles.addButton,
                      isCourseInCart(course.id) && styles.addedButton
                    ]}
                    onPress={() => toggleCourseInCart(course)}
                  >
                    <Text style={styles.addButtonText}>
                      {isCourseInCart(course.id) ? 'Added' : 'Add'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
              
            ))}
          </View>
        </View>

        {/* Quote Section */}
        {cart.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quote</Text>
            <View style={styles.quoteContainer}>
              {cart.map((item: CartItem) => (
                <View key={item.id} style={styles.quoteItem}>
                  <Text style={styles.quoteText}>{item.title}</Text>
                  <Text style={styles.quotePrice}>R{item.price}</Text>
                </View>
              ))}
              <View style={styles.quoteTotal}>
                <Text style={styles.totalText}>TOTAL - R{calculateTotal()}</Text>
              </View>
            </View>
          </View>
        )}

        {/* Contact Form */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>CONTACT US</Text>
          <View style={styles.contactForm}>
            <TextInput
              style={styles.input}
              placeholder="NAME:"
              value={contactForm.name}
              onChangeText={(text: string) => handleInputChange('name', text)}
            />
            <TextInput
              style={styles.input}
              placeholder="EMAIL:"
              value={contactForm.email}
              onChangeText={(text: string) => handleInputChange('email', text)}
              keyboardType="email-address"
            />
            <TextInput
              style={styles.input}
              placeholder="CELL NO:"
              value={contactForm.cellNo}
              onChangeText={(text: string) => handleInputChange('cellNo', text)}
              keyboardType="phone-pad"
            />
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="DESCRIPTION:"
              value={contactForm.description}
              onChangeText={(text: string) => handleInputChange('description', text)}
              multiline
              numberOfLines={4}
            />
            <TouchableOpacity style={styles.submitButton} onPress={handleContactSubmit}>
              <Text style={styles.submitButtonText}>SUBMIT</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Map Location */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>OUR LOCATION</Text>
          <View style={styles.mapPlaceholder}>
            <Text style={styles.mapText}>Map location</Text>
            <Text style={styles.addressText}>
              RANDBURG Empowering the Nation{'\n'}
              Ferndale 2194{'\n'}
              40 St James street
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>TALK TO US</Text>
          <Text style={styles.footerText}>The National Central Parks Association</Text>
          <Text style={styles.footerText}>www.empn.com</Text>
        </View>
      </ScrollView>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#e1ff00ff',
    padding: 16,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#000000ff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  heroSection: {
    backgroundColor: '#13e700ff',
    padding: 20,
    alignItems: 'center',
  },
  heroTitle: {
    color: '#000000ff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  section: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ecf0f1',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#2c3e50',
  },
  sectionText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#7f8c8d',
  },
  aboutCard: {
    backgroundColor: '#ecf0f1',
    padding: 16,
    borderRadius: 8,
  },
  aboutTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#000000ff',
  },
  aboutText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#7f8c8d',
    marginBottom: 12,
  },
  readMoreButton: {
    alignSelf: 'flex-start',
  },
  readMoreText: {
    color: '#e74c3c',
    fontWeight: 'bold',
  },
  featuresRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  featureItem: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000000ff',
  },
  coursesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  courseCard: {
    width: '48%',
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  courseTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#e4dc06ff',
  },
  courseDescription: {
    fontSize: 12,
    color: '#7f8c8d',
    marginBottom: 8,
  },
  courseFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  coursePrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#15ff00ff',
  },
  addButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  addedButton: {
    backgroundColor: '#000000ff',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  quoteContainer: {
    backgroundColor: '#ecf0f1',
    padding: 16,
    borderRadius: 8,
  },
  quoteItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  quoteText: {
    fontSize: 14,
    color: '#39502cff',
  },
  quotePrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  quoteTotal: {
    borderTopWidth: 1,
    borderTopColor: '#bdc3c7',
    paddingTop: 8,
    marginTop: 8,
  },
  totalText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#e74c3c',
    textAlign: 'right',
  },
  contactForm: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 4,
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#e74c3c',
    padding: 16,
    borderRadius: 4,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  mapPlaceholder: {
    backgroundColor: '#bdc3c7',
    height: 200,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapText: {
    fontSize: 16,
    color: '#000000ff',
    marginBottom: 8,
  },
  addressText: {
    fontSize: 14,
    color: '#000000ff',
    textAlign: 'center',
  },
  footer: {
    backgroundColor: '#ecfd00ff',
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    color: '#000000ff',
    fontSize: 14,
    marginBottom: 4,
    textAlign: 'center',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#17d827ff',
    paddingVertical: 12,
  },
  navItem: {
    color: '#000000ff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default App;

