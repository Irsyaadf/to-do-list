// src/pages/Dashboard.jsx
import { useState, useEffect } from "react";
import { database } from "../lib/supabaseClient";
import { useAuth } from "../context/AuthContext";
import Header from "../components/Header";
import {
  Layout,
  Button,
  Input,
  List,
  Checkbox,
  Typography,
  Space,
  message,
  Card,
  Avatar,
  Row,
  Col,
} from "antd";
import {
  PlusOutlined,
  LogoutOutlined,
  DeleteOutlined,
  CheckCircleTwoTone,
  ClockCircleTwoTone,
  UserOutlined,
} from "@ant-design/icons";
import Footer from "../components/Footer";

const { Content } = Layout;
const { Title, Text } = Typography;

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    const { data, error } = await database.getTasks();
    if (error) {
      message.error(error.message);
    } else {
      setTasks(data);
    }
    setLoading(false);
  };

  const addTask = async () => {
    if (!taskName.trim()) return;
    const { data, error } = await database.addTasks(taskName);
    if (error) {
      message.error(error.message);
    } else if (data?.length) {
      setTasks([data[0], ...tasks]);
      setTaskName("");
      message.success("Task added!");
    }
  };

  const toggleTask = async (task) => {
    const { data, error } = await database.updateTasks(task.id, {
      is_complete: !task.is_complete,
    });
    if (error) {
      message.error(error.message);
    } else if (data?.length) {
      setTasks(tasks.map((t) => (t.id === task.id ? data[0] : t)));
    }
  };

  const deleteTask = async (taskId) => {
    const { error } = await database.deleteTasks(taskId);
    if (error) {
      message.error(error.message);
    } else {
      setTasks(tasks.filter((t) => t.id !== taskId));
      message.success("Task deleted!");
    }
  };

  const pendingTasks = tasks.filter((t) => !t.is_complete);
  const completedTasks = tasks.filter((t) => t.is_complete);

  return (
    <Layout className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
    <Header />

      {/* Content */}
      <Content className="p-6">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Input Add Task */}
          <Card className="shadow rounded-xl" bodyStyle={{ padding: "16px" }}>
            <Space.Compact className="w-full">
              <Input
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
                placeholder="✍️ Write a new task..."
                onPressEnter={addTask}
                size="large"
              />
              <Button
                type="primary"
                icon={<PlusOutlined />}
                size="large"
                onClick={addTask}
              >
                Add
              </Button>
            </Space.Compact>
          </Card>

          {/* Dua kolom: Pending kiri, Completed kanan */}
          <Row gutter={24}>
            {/* Pending Tasks */}
            <Col xs={24} md={12}>
              <Card
                title={
                  <Space>
                    <ClockCircleTwoTone twoToneColor="#faad14" />
                    <Title level={5} className="!mb-0">
                      Pending Tasks
                    </Title>
                  </Space>
                }
                className="shadow rounded-xl h-full"
              >
                <List
                  loading={loading}
                  dataSource={pendingTasks}
                  locale={{ emptyText: "🎉 All tasks done!" }}
                  renderItem={(task) => (
                    <List.Item
                      className="rounded-lg hover:bg-gray-50 transition"
                      actions={[
                        <Button
                          type="text"
                          icon={<DeleteOutlined />}
                          danger
                          onClick={() => deleteTask(task.id)}
                        />,
                      ]}
                    >
                      <Checkbox
                        checked={task.is_complete}
                        onChange={() => toggleTask(task)}
                      >
                        <Text>{task.task_name}</Text>
                      </Checkbox>
                    </List.Item>
                  )}
                />
              </Card>
            </Col>

            {/* Completed Tasks */}
            <Col xs={24} md={12}>
              <Card
                title={
                  <Space>
                    <CheckCircleTwoTone twoToneColor="#52c41a" />
                    <Title level={5} className="!mb-0">
                      Completed
                    </Title>
                  </Space>
                }
                className="shadow rounded-xl h-full"
              >
                <List
                  loading={loading}
                  dataSource={completedTasks}
                  locale={{ emptyText: "😎 Nothing completed yet" }}
                  renderItem={(task) => (
                    <List.Item
                      className="rounded-lg hover:bg-gray-50 transition"
                      actions={[
                        <Button
                          type="text"
                          icon={<DeleteOutlined />}
                          danger
                          onClick={() => deleteTask(task.id)}
                        />,
                      ]}
                    >
                      <Checkbox
                        checked={task.is_complete}
                        onChange={() => toggleTask(task)}
                      >
                        <Text delete type="secondary">
                          {task.task_name}
                        </Text>
                      </Checkbox>
                    </List.Item>
                  )}
                />
              </Card>
            </Col>
          </Row>
        </div>
      </Content>
      <Footer />
    </Layout>
  );
}
