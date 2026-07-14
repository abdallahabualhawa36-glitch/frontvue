Abdallah Hawa, [14.07.2026 17:02]
<template>
  <div class="container mt-5">
    <div class="row">
      <!-- Users -->
      <div class="col-md-4">
        <div class="card shadow">
          <div class="card-header bg-primary text-white">
            Users
          </div>

          <div class="list-group list-group-flush">
            <button
              v-for="user in users"
              :key="user.id"
              type="button"
              class="list-group-item list-group-item-action"
              :class="{
                active: selectedUser?.id === user.id,
              }"
              @click="selectUser(user)"
            >
              {{ user.firstname }}
              {{ user.lastname }}

              <span class="badge bg-secondary ms-2">
                {{ user.role }}
              </span>
            </button>

            <div
              v-if="users.length === 0"
              class="p-3 text-muted"
            >
              No users found
            </div>
          </div>
        </div>
      </div>

      <!-- Conversation -->
      <div class="col-md-8">
        <div class="card shadow">
          <div class="card-header bg-dark text-white">
            <span v-if="selectedUser">
              Chat with
              {{ selectedUser.firstname }}
              {{ selectedUser.lastname }}
            </span>

            <span v-else>
              Choose a user
            </span>
          </div>

          <div
            ref="messagesBox"
            class="card-body overflow-auto"
            style="height: 450px"
          >
            <div
              v-if="!selectedUser"
              class="text-center text-muted mt-5"
            >
              Select a user to start chatting
            </div>

            <div
              v-for="message in messages"
              :key="message.id"
              class="d-flex mb-3"
              :class="{
                'justify-content-end':
                  message.sender_id === currentUser.id,
              }"
            >
              <div
                class="p-2 rounded"
                :class="
                  message.sender_id === currentUser.id
                    ? 'bg-primary text-white'
                    : 'bg-light border'
                "
                style="max-width: 70%"
              >
                <div>
                  {{ message.message }}
                </div>

                <small>
                  {{ formatTime(message.created_at) }}
                </small>
              </div>
            </div>
          </div>

          <div class="card-footer">
            <form
              class="d-flex gap-2"
              @submit.prevent="sendMessage"
            >
              <input
                v-model="newMessage"
                type="text"
                class="form-control"
                placeholder="Write a message..."
                :disabled="!selectedUser || sending"
              />

              <button
                type="submit"
                class="btn btn-success"
                :disabled="
                  !selectedUser ||
                  !newMessage.trim() ||
                  sending
                "
              >
                {{ sending ? "Sending..." : "Send" }}
              </button>
            </form>

            <div
              v-if="errorMessage"
              class="text-danger mt-2"
            >
              {{ errorMessage }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from "../services/api";
import echo from "../services/echo";

export default {
  name: "ChatView",

  data() {
    return {
      currentUser: {
        id: null,
      },

      users: [],
      selectedUser: null,
      messages: [],
      newMessage: "",
      sending: false,
      errorMessage: "",
    };
  },

  async mounted() {
    await this.getCurrentUser();
    await this.getUsers();

    this.listenForMessages();
  },

beforeUnmount() {
    if (this.currentUser.id) {
      echo.leave(`chat.${this.currentUser.id}`);
    }
  },

  methods: {
    async getCurrentUser() {
      try {
        const response = await api.get("/user");

        this.currentUser = response.data;
      } catch (error) {
        console.log(error.response?.data);
      }
    },

    async getUsers() {
      try {
        const response = await api.get("/chat/users");

        this.users = response.data;
      } catch (error) {
        console.log(error.response?.data);
      }
    },

    async selectUser(user) {
      this.selectedUser = user;
      this.messages = [];
      this.errorMessage = "";

      try {
        const response = await api.get(`/chat/messages/${user.id}`
        );

        this.messages = response.data;

        this.scrollToBottom();
      } catch (error) {
        console.log(error.response?.data);

        this.errorMessage =
          "Failed to load conversation";
      }
    },

    async sendMessage() {
      if (
        !this.selectedUser ||
        !this.newMessage.trim()
      ) {
        return;
      }

      this.sending = true;
      this.errorMessage = "";

      try {
        const response = await api.post(
          "/chat/messages",
          {
            receiver_id: this.selectedUser.id,
            message: this.newMessage.trim(),
          }
        );

        this.messages.push(response.data);

        this.newMessage = "";

        this.scrollToBottom();
      } catch (error) {
        console.log(error.response?.data);

        this.errorMessage =
          error.response?.data?.message ||
          "Failed to send message";
      } finally {
        this.sending = false;
      }
    },

    listenForMessages() {
      echo
        .private(`chat.${this.currentUser.id}`)
        .listen(".message.sent", (event) => {
          const receivedMessage = event.message;

          if (
            this.selectedUser &&
            receivedMessage.sender_id ===
              this.selectedUser.id
          ) {
            this.messages.push(receivedMessage);

            this.scrollToBottom();
          }
        });
    },

    scrollToBottom() {
      this.$nextTick(() => {
        const box = this.$refs.messagesBox;

        if (box) {
          box.scrollTop = box.scrollHeight;
        }
      });
    },

    formatTime(date) {
      return new Date(date).toLocaleTimeString(
        [],
        {
          hour: "2-digit",
          minute: "2-digit",
        }
      );
    },
  },
};
</script>