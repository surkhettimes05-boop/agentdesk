-- AgentDesk Database Schema for Supabase

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create content_ideas table
CREATE TABLE IF NOT EXISTS content_ideas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  target_audience VARCHAR(255),
  tone VARCHAR(50),
  platform VARCHAR(50),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create generated_content table
CREATE TABLE IF NOT EXISTS generated_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content_idea_id UUID REFERENCES content_ideas(id) ON DELETE SET NULL,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  hook TEXT NOT NULL,
  short_form_script TEXT,
  caption TEXT,
  hashtags TEXT[] DEFAULT '{}',
  cta TEXT,
  status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'approved', 'posted')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create prompts table
CREATE TABLE IF NOT EXISTS prompts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(50),
  text TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create activity_logs table
CREATE TABLE IF NOT EXISTS activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  action VARCHAR(255) NOT NULL,
  metadata JSONB,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_projects_user_id ON projects(user_id);
CREATE INDEX IF NOT EXISTS idx_content_ideas_project_id ON content_ideas(project_id);
CREATE INDEX IF NOT EXISTS idx_generated_content_project_id ON generated_content(project_id);
CREATE INDEX IF NOT EXISTS idx_generated_content_status ON generated_content(status);
CREATE INDEX IF NOT EXISTS idx_prompts_project_id ON prompts(project_id);
CREATE INDEX IF NOT EXISTS idx_activity_logs_project_id ON activity_logs(project_id);

-- Enable Row Level Security
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_ideas ENABLE ROW LEVEL SECURITY;
ALTER TABLE generated_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE prompts ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;

-- Create policies for RLS
CREATE POLICY projects_select ON projects
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY projects_insert ON projects
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY projects_update ON projects
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY projects_delete ON projects
  FOR DELETE USING (auth.uid() = user_id);

-- Allow all authenticated users to view/modify content_ideas if they own the project
CREATE POLICY content_ideas_select ON content_ideas
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = content_ideas.project_id AND projects.user_id = auth.uid())
  );

CREATE POLICY content_ideas_insert ON content_ideas
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = content_ideas.project_id AND projects.user_id = auth.uid())
  );

CREATE POLICY content_ideas_update ON content_ideas
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = content_ideas.project_id AND projects.user_id = auth.uid())
  );

CREATE POLICY content_ideas_delete ON content_ideas
  FOR DELETE USING (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = content_ideas.project_id AND projects.user_id = auth.uid())
  );

-- Similar policies for generated_content
CREATE POLICY generated_content_select ON generated_content
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = generated_content.project_id AND projects.user_id = auth.uid())
  );

CREATE POLICY generated_content_insert ON generated_content
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = generated_content.project_id AND projects.user_id = auth.uid())
  );

CREATE POLICY generated_content_update ON generated_content
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = generated_content.project_id AND projects.user_id = auth.uid())
  );

CREATE POLICY generated_content_delete ON generated_content
  FOR DELETE USING (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = generated_content.project_id AND projects.user_id = auth.uid())
  );

-- Similar policies for prompts
CREATE POLICY prompts_select ON prompts
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = prompts.project_id AND projects.user_id = auth.uid())
  );

CREATE POLICY prompts_insert ON prompts
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = prompts.project_id AND projects.user_id = auth.uid())
  );

CREATE POLICY prompts_update ON prompts
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = prompts.project_id AND projects.user_id = auth.uid())
  );

CREATE POLICY prompts_delete ON prompts
  FOR DELETE USING (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = prompts.project_id AND projects.user_id = auth.uid())
  );

-- Similar policies for activity_logs
CREATE POLICY activity_logs_select ON activity_logs
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = activity_logs.project_id AND projects.user_id = auth.uid())
  );

CREATE POLICY activity_logs_insert ON activity_logs
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM projects WHERE projects.id = activity_logs.project_id AND projects.user_id = auth.uid())
  );
