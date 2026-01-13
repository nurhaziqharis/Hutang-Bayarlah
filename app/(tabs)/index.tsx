import { BillToUser } from "@/dtos/billuser";
import { useAuth } from "@/services/authcontextservice";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { default as BillService, default as billservice } from "../../services/billservice";

// Type definitions
interface Person {
  id: number;
  name: string;
  amount: number;
  dueDate: string;
}

interface Transaction {
  id: number;
  type: "paid" | "received";
  person: string;
  amount: number;
  date: string;
}

// Sample contacts list for dropdown
const CONTACTS = [
  { id: 1, name: "Sarah Abdullah" },
  { id: 2, name: "Ahmad Rizki" },
  { id: 3, name: "Dewi Sartika" },
  { id: 4, name: "Budi Santoso" },
  { id: 5, name: "Siti Nurhaliza" },
  { id: 6, name: "Andi Wijaya" },
  { id: 7, name: "Lisa Kurniawan" },
];

export default function HomeScreen() {
  const { user } = useAuth();
  const [receivable, setReceivable] = useState<number>(0);
  const [hutang, setHutang] = useState<number>(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [newBill, setNewBill] = useState({ name: "", amount: "" });
  const [searchQuery, setSearchQuery] = useState("");
  
  // Animation values
  const dropdownHeight = useRef(new Animated.Value(0)).current;
  const dropdownOpacity = useRef(new Animated.Value(0)).current;

  const onPressAddButton = () => {
    setModalVisible(true);
  };

  const handleSaveBill = async () => {
  // 1. Guard Clause: Ensure user is logged in
  if (!user || !user.id) {
    console.error("User not found. Cannot save bill.");
    return;
  }

  const billToUser: BillToUser = {
    billtitle: newBill.name,
    totalbill: parseFloat(newBill.amount), 
    totaltax: parseFloat("0"),
    user: {
      id: 18,
      email: user.email,
      name: user.fullname
    }
  };

  try {
    // 3. Call the service and WAIT for the result
    const response = await billservice.addNewBill(billToUser);

    if (response) {
      // 4. Reset UI ONLY after successful save
      console.log("Bill saved successfully:", response);
      setModalVisible(false);
      setNewBill({ name: "", amount: "" });
      setSearchQuery("");
    }
  } catch (error) {
    // 5. Error handling
    console.error("Failed to add bill:", error);
    alert("Could not save the bill. Please try again.");
  }
};

  const closeModal = () => {
    setModalVisible(false);
    setNewBill({ name: "", amount: "" });
    setSearchQuery("");
    setDropdownVisible(false);
    // Reset animation values
    dropdownHeight.setValue(0);
    dropdownOpacity.setValue(0);
  };

  const confirmBill = (amount : number) => {

  }

  const toggleDropdown = () => {
    if (dropdownVisible) {
      // Close dropdown with animation
      Animated.parallel([
        Animated.timing(dropdownHeight, {
          toValue: 0,
          duration: 250,
          useNativeDriver: false,
        }),
        Animated.timing(dropdownOpacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: false,
        }),
      ]).start(() => setDropdownVisible(false));
    } else {
      // Open dropdown with animation
      setDropdownVisible(true);
      Animated.parallel([
        Animated.timing(dropdownHeight, {
          toValue: 200,
          duration: 300,
          useNativeDriver: false,
        }),
        Animated.timing(dropdownOpacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: false,
        }),
      ]).start();
    }
  };

  const selectContact = (contactName: string) => {
    setNewBill({ ...newBill, name: contactName });
    setSearchQuery(contactName);
    toggleDropdown(); // Use toggle to animate close
  };

  const filteredContacts = CONTACTS;

  useEffect(() => {
    if (!user?.id) return;

    const userid = user.id.toString();

    async function fetchPayableData() {
      try {
        const data = await BillService.getMyReceivable(userid);
        setReceivable(data.value || 0);
      } catch (error) {
        console.error("Error fetching receivable:", error);
      }
    }

    async function fetchOweData() {
      try {
        const data = await BillService.getMyHutang(userid);
        setHutang(data.value || 0);
      } catch (error) {
        console.error("Error fetching hutang:", error);
      }
    }

    fetchPayableData();
    // fetchOweData();
  }, [user?.id]);

  const peopleToPay: Person[] = [
    { id: 1, name: "Sarah Abdullah", amount: 500000, dueDate: "15 Jan" },
    { id: 2, name: "Ahmad Rizki", amount: 250000, dueDate: "20 Jan" },
    { id: 3, name: "Dewi Sartika", amount: 100000, dueDate: "25 Jan" },
  ];

  const recentTransactions: Transaction[] = [
    {
      id: 1,
      type: "paid",
      person: "Budi Santoso",
      amount: 300000,
      date: "8 Jan",
    },
    {
      id: 2,
      type: "received",
      person: "Siti Nurhaliza",
      amount: 150000,
      date: "7 Jan",
    },
    {
      id: 3,
      type: "paid",
      person: "Andi Wijaya",
      amount: 200000,
      date: "5 Jan",
    },
    {
      id: 4,
      type: "received",
      person: "Lisa Kurniawan",
      amount: 450000,
      date: "3 Jan",
    },
    {
      id: 5,
      type: "paid",
      person: "Rudi Hermawan",
      amount: 175000,
      date: "1 Jan",
    },
  ];

  const formatCurrency = (amount: number): string => {
    return `${(amount / 1000).toFixed(0)}K`;
  };

  const formatCurrencyFull = (amount: number = 0): string => {
    return `RM ${amount.toLocaleString("en-MY")}`;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.greeting}>Hello</Text>
          <Text style={styles.email}>{user?.email || "Guest"}</Text>
        </View>
        <View style={styles.headerRight}>
          <Pressable
            onPress={onPressAddButton}
            android_ripple={{
              color: "rgba(255, 255, 255, 0.1)",
              borderless: true,
            }}
            style={({ pressed }) => [
              styles.addButton,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Ionicons name="add" size={28} color="white" />
          </Pressable>
        </View>
      </View>

      {/* Balance Cards */}
      <View style={styles.balanceContainer}>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Receivable</Text>
          <Text style={styles.balanceAmount}>
            {formatCurrencyFull(receivable)}
          </Text>
        </View>

        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Payable</Text>
          <Text style={[styles.balanceAmount, styles.payableAmount]}>
            {formatCurrencyFull(hutang)}
          </Text>
        </View>
      </View>

      {/* People to Pay */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>To Pay</Text>

        {peopleToPay.map((person, index) => (
          <TouchableOpacity
            key={person.id}
            style={[
              styles.listItem,
              index === peopleToPay.length - 1 && styles.listItemLast,
            ]}
            activeOpacity={0.6}
          >
            <View style={styles.listLeft}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{person.name.charAt(0)}</Text>
              </View>
              <View style={styles.listInfo}>
                <Text style={styles.listName}>{person.name}</Text>
                <Text style={styles.listDate}>{person.dueDate}</Text>
              </View>
            </View>
            <Text style={styles.listAmount}>
              {formatCurrency(person.amount)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Recent Transactions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent</Text>

        {recentTransactions.map((transaction, index) => (
          <View
            key={transaction.id}
            style={[
              styles.listItem,
              index === recentTransactions.length - 1 && styles.listItemLast,
            ]}
          >
            <View style={styles.listLeft}>
              <View style={styles.listInfo}>
                <Text style={styles.listName}>{transaction.person}</Text>
                <Text style={styles.listDate}>{transaction.date}</Text>
              </View>
            </View>
            <Text
              style={[
                styles.transactionAmount,
                transaction.type === "received" && styles.receivedAmount,
              ]}
            >
              {transaction.type === "paid" ? "-" : "+"}
              {formatCurrency(transaction.amount)}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.bottomSpace} />

      {/* Modal when user click add */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalOverlay}
        >
          <Pressable style={styles.modalBackground} onPress={closeModal}>
            <Pressable
              style={styles.modalContent}
              onPress={(e) => e.stopPropagation()}
            >
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Add New Bill</Text>
                <TouchableOpacity onPress={closeModal}>
                  <Ionicons name="close" size={24} color="#8E8E93" />
                </TouchableOpacity>
              </View>

              {/* Custom Dropdown for Person Name */}
              <Text style={styles.inputLabel}>Person Name</Text>
              <View style={styles.dropdownContainer}>
                <Pressable
                  style={styles.dropdownTrigger}
                  onPress={toggleDropdown}
                >
                  <TextInput
                    style={styles.dropdownInput}
                    placeholder="Select person"
                    placeholderTextColor="#48484A"
                    value={searchQuery}
                    editable={false}
                    pointerEvents="none"
                  />
                  <Ionicons
                    name={dropdownVisible ? "chevron-up" : "chevron-down"}
                    size={20}
                    color="#8E8E93"
                  />
                </Pressable>

                {/* Dropdown List with Animation */}
                {dropdownVisible && (
                  <Animated.View 
                    style={[
                      styles.dropdownList,
                      {
                        height: dropdownHeight,
                        opacity: dropdownOpacity,
                      }
                    ]}
                  >
                    <ScrollView
                      style={styles.dropdownScroll}
                      nestedScrollEnabled={true}
                      showsVerticalScrollIndicator={false}
                    >
                      {filteredContacts.length > 0 ? (
                        filteredContacts.map((contact, index) => (
                          <TouchableOpacity
                            key={contact.id}
                            style={[
                              styles.dropdownItem,
                              index === filteredContacts.length - 1 &&
                                styles.dropdownItemLast,
                            ]}
                            onPress={() => selectContact(contact.name)}
                          >
                            <View style={styles.dropdownAvatar}>
                              <Text style={styles.dropdownAvatarText}>
                                {contact.name.charAt(0)}
                              </Text>
                            </View>
                            <Text style={styles.dropdownItemText}>
                              {contact.name}
                            </Text>
                          </TouchableOpacity>
                        ))
                      ) : (
                        <View style={styles.dropdownEmpty}>
                          <Text style={styles.dropdownEmptyText}>
                            No contacts found
                          </Text>
                        </View>
                      )}
                    </ScrollView>
                  </Animated.View>
                )}
              </View>

              <Text style={styles.inputLabel}>Amount (RM)</Text>
              <TextInput
                style={styles.input}
                placeholder="0.00"
                placeholderTextColor="#48484A"
                keyboardType="numeric"
                value={newBill.amount}
                onChangeText={(text) =>
                  setNewBill({ ...newBill, amount: text })
                }
              />

              <TouchableOpacity
                style={styles.saveButton}
                onPress={handleSaveBill}
              >
                <Text style={styles.saveButtonText}>Confirm Bill</Text>
              </TouchableOpacity>
            </Pressable>
          </Pressable>
        </KeyboardAvoidingView>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  header: {
    flexDirection: "row",
    paddingHorizontal: 24,
    paddingTop: 70,
    paddingBottom: 32,
    alignItems: "center",
  },
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    justifyContent: "center",
    alignItems: "flex-end",
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#1C1C1E",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2C2C2E",
  },
  greeting: {
    fontSize: 34,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.3,
    marginBottom: 2,
  },
  email: {
    fontSize: 17,
    color: "#8E8E93",
    fontWeight: "400",
  },
  balanceContainer: {
    paddingHorizontal: 24,
    gap: 12,
    marginBottom: 40,
  },
  balanceCard: {
    backgroundColor: "#1C1C1E",
    borderRadius: 16,
    padding: 20,
  },
  balanceLabel: {
    fontSize: 15,
    color: "#8E8E93",
    fontWeight: "400",
    marginBottom: 4,
  },
  balanceAmount: {
    fontSize: 28,
    fontWeight: "600",
    color: "#34C759",
  },
  payableAmount: {
    color: "#FF3B30",
  },
  section: {
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
    paddingHorizontal: 24,
    marginBottom: 12,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderBottomWidth: 0.5,
    borderBottomColor: "#2C2C2E",
  },
  listItemLast: {
    borderBottomWidth: 0,
  },
  listLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#2C2C2E",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    fontSize: 17,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  listInfo: {
    flex: 1,
  },
  listName: {
    fontSize: 17,
    color: "#FFFFFF",
    marginBottom: 2,
  },
  listDate: {
    fontSize: 15,
    color: "#8E8E93",
  },
  listAmount: {
    fontSize: 17,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  transactionAmount: {
    fontSize: 17,
    fontWeight: "600",
    color: "#FF3B30",
  },
  receivedAmount: {
    color: "#34C759",
  },
  bottomSpace: {
    height: 60,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalBackground: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#1C1C1E",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  inputLabel: {
    color: "#8E8E93",
    fontSize: 13,
    marginBottom: 8,
    textTransform: "uppercase",
  },
  input: {
    backgroundColor: "#2C2C2E",
    borderRadius: 12,
    padding: 16,
    color: "#FFFFFF",
    fontSize: 17,
    marginBottom: 20,
  },
  // Dropdown Styles
  dropdownContainer: {
    marginBottom: 20,
    zIndex: 1000,
  },
  dropdownTrigger: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2C2C2E",
    borderRadius: 12,
    paddingRight: 16,
  },
  dropdownInput: {
    flex: 1,
    padding: 16,
    color: "#FFFFFF",
    fontSize: 17,
  },
  dropdownList: {
    backgroundColor: "#2C2C2E",
    borderRadius: 12,
    marginTop: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#3A3A3C",
  },
  dropdownScroll: {
    maxHeight: 200,
  },
  dropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "#3A3A3C",
  },
  dropdownItemLast: {
    borderBottomWidth: 0,
  },
  dropdownAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#1C1C1E",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  dropdownAvatarText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  dropdownItemText: {
    fontSize: 16,
    color: "#FFFFFF",
  },
  dropdownEmpty: {
    padding: 20,
    alignItems: "center",
  },
  dropdownEmptyText: {
    fontSize: 15,
    color: "#8E8E93",
  },
  saveButton: {
    backgroundColor: "#34C759",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginTop: 10,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "600",
  },
});