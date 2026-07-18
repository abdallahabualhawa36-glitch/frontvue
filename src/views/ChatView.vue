<template>
  <div class="min-h-screen bg-[#F6F4EF] px-4 py-10">
    <div
      class="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm md:grid-cols-[320px_1fr]"
    >
      <!-- Users Sidebar -->
      <aside class="border-b border-stone-200 md:border-b-0 md:border-r">
        <div class="border-b border-stone-200 px-6 py-5">
          <p
            class="text-xs font-medium uppercase tracking-[0.25em] text-stone-500"
          >
            Conversations
          </p>

          <h2 class="mt-2 text-xl font-semibold text-[#1F2421]">
            Users
          </h2>
        </div>

        <div class="max-h-[640px] overflow-y-auto p-3">
          <button
            v-for="user in users"
            :key="user.id"
            type="button"
            class="mb-2 flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition duration-200"
            :class="
              selectedUser?.id === user.id
                ? 'bg-[#1F2421] text-white shadow-sm'
                : 'text-stone-700 hover:bg-stone-100'
            "
            @click="selectUser(user)"
          >
            <div class="flex min-w-0 items-center gap-3">
              <div
                class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-semibold uppercase"
                :class="
                  selectedUser?.id === user.id
                    ? 'bg-white/15 text-white'
                    : 'bg-stone-200 text-stone-700'
                "
              >
                {{ user.firstname?.charAt(0) }}
                {{ user.lastname?.charAt(0) }}
              </div>

              <div class="min-w-0">
                <p class="truncate font-medium">
                  {{ user.firstname }}
                  {{ user.lastname }}
                </p>

                <p
                  class="mt-0.5 text-xs capitalize"
                  :class="
                    selectedUser?.id === user.id
                      ? 'text-stone-300'
                      : 'text-stone-500'
                  "
                >
                  {{ user.role }}
                </p>
              </div>
            </div>

            <span
              class="h-2.5 w-2.5 shrink-0 rounded-full"
              :class="
                selectedUser?.id === user.id
                  ? 'bg-emerald-400'
                  : 'bg-stone-300'
              "
            ></span>
          </button>

          <div
            v-if="users.length === 0"
            class="rounded-2xl border border-dashed border-stone-300 px-4 py-10 text-center"
          >
            <p class="text-sm text-stone-500">
              No users found
            </p>
          </div>
        </div>
      </aside>

      <!-- Chat Area -->
      <section class="flex min-h-[640px] flex-col">
        <!-- Chat Header -->
        <header
          class="flex min-h-[82px] items-center justify-between border-b border-stone-200 px-6"
        >
          <div v-if="selectedUser" class="flex items-center gap-3">
            <div
              class="flex h-11 w-11 items-center justify-center rounded-full bg-[#1F2421] text-sm font-semibold uppercase text-white"
            >
              {{ selectedUser.firstname?.charAt(0) }}
              {{ selectedUser.lastname?.charAt(0) }}
            </div>

            <div>
              <h3 class="font-semibold text-[#1F2421]">
                {{ selectedUser.firstname }}
                {{ selectedUser.lastname }}
              </h3>

              <p class="text-xs capitalize text-stone-500">
                {{ selectedUser.role }}
              </p>
            </div>
          </div>

          <div v-else>
            <p
              class="text-xs font-medium uppercase tracking-[0.2em] text-stone-400"
            >
              Chat
            </p>

            <h3 class="mt-1 font-semibold text-[#1F2421]">
              Choose a user
            </h3>
          </div>

          <div
            v-if="selectedUser"
            class="rounded-full border border-stone-200 px-3 py-1 text-xs text-stone-500"
          >
            Course chat
          </div>
        </header>

        <!-- Messages -->
        <div
          ref="messagesBox"
          class="flex-1 overflow-y-auto bg-stone-50/60 px-5 py-6 sm:px-8"
        >
          <div
            v-if="!selectedUser"
            class="flex h-full min-h-[420px] flex-col items-center justify-center text-center"
          >
            <div
              class="flex h-16 w-16 items-center justify-center rounded-full bg-stone-200 text-2xl text-stone-500"
            >
              ✦
            </div>

            <h3 class="mt-5 text-lg font-semibold text-[#1F2421]">
              Select a user
            </h3>

            <p class="mt-2 max-w-xs text-sm leading-6 text-stone-500">
              Choose a student or teacher from the list to start chatting.
            </p>
          </div>

          <div
            v-for="message in messages"
            :key="message.id"
            class="mb-4 flex"
            :class="
              Number(message.sender_id) === Number(currentUser.id)
                ? 'justify-end'
                : 'justify-start'
            "
          >
            <div
              class="max-w-[82%] rounded-2xl px-4 py-3 sm:max-w-[70%]"
              :class="
                Number(message.sender_id) === Number(currentUser.id)
                  ? 'rounded-br-md bg-[#1F2421] text-white'
                  : 'rounded-bl-md border border-stone-200 bg-white text-stone-800 shadow-sm'
              "
            >
              <p class="break-words text-sm leading-6">
                {{ message.message }}
              </p>

              <p
                class="mt-1.5 text-right text-[11px]"
                :class="
                  Number(message.sender_id) === Number(currentUser.id)
                    ? 'text-stone-300'
                    : 'text-stone-400'
                "
              >
                {{ formatTime(message.created_at) }}
              </p>
            </div>
          </div>
        </div>

        <!-- Message Form -->
        <footer class="border-t border-stone-200 bg-white p-4 sm:p-5">
          <form
            class="flex items-center gap-3"
            @submit.prevent="sendMessage"
          >
            <input
              v-model="newMessage"
              type="text"
              class="min-w-0 flex-1 rounded-2xl border border-stone-300 bg-stone-50 px-4 py-3 text-sm text-[#1F2421] outline-none transition placeholder:text-stone-400 focus:border-[#1F2421] focus:bg-white focus:ring-2 focus:ring-stone-200 disabled:cursor-not-allowed disabled:opacity-60"
              placeholder="Write a message..."
              :disabled="!selectedUser || sending"
            />

            <button
              type="submit"
              class="inline-flex h-12 items-center justify-center rounded-2xl bg-[#1F2421] px-6 text-sm font-medium text-white transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-40"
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
            class="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
          >
            {{ errorMessage }}
          </div>
        </footer>
      </section>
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
      courseId: null,
    };
  },

  async mounted() {
    this.courseId = this.$route.params.courseId;

    await this.getCurrentUser();
    await this.getUsers();

    if (this.currentUser.id) {
      this.listenForMessages();
    }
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
        const response = await api.get(
          `/courses/${this.courseId}/chat/users`
        );

        this.users = response.data;

        if (
          this.currentUser.role === "student" &&
          this.users.length === 1
        ) {
          await this.selectUser(this.users[0]);
        }
      } catch (error) {
        console.log(error.response?.data);

        this.errorMessage =
          error.response?.data?.message ||
          "Failed to load chat users";
      }
    },

    async selectUser(user) {
      this.selectedUser = user;
      this.messages = [];
      this.errorMessage = "";

      try {
        const response = await api.get(
          `/courses/${this.courseId}/chat/messages/${user.id}`
        );

        this.messages = response.data;

        this.scrollToBottom();
      } catch (error) {
        console.log(error.response?.data);

        this.errorMessage =
          error.response?.data?.message ||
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
          `/courses/${this.courseId}/chat/messages`,
          {
            receiver_id: this.selectedUser.id,
            message: this.newMessage.trim(),
          },
          {
            headers: {
              "X-Socket-ID": echo.socketId(),
            },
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
            Number(receivedMessage.sender_id) ===
              Number(this.selectedUser.id) &&
            Number(receivedMessage.course_id) ===
              Number(this.courseId)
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
      return new Date(date).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    },
  },
};
</script>